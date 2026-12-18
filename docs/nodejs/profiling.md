---
ContentId: 3DAE803B-D479-4143-976F-B69F00A73891
DateApproved: 12/18/2026
MetaDescription: Learn more about profiling your JavaScript performance in the {% data variables.product.prodname_vscode %} editor.
---
# Performance Profiling JavaScript

{% data variables.product.prodname_vscode %} supports collecting and viewing performance profiles for JavaScript programs. To get started, you'll first need to have the debugger configured for your [Node.js program](/docs/nodejs/nodejs-debugging.md) or [browser app](/docs/nodejs/browser-debugging.md).

## Types of profiles

Depending on what you want to optimize, there are different kinds of profiles you may want to take.

* **CPU Profile**: A CPU profile tells you where your program is spending its time while in JavaScript. Remember that, while you can wait on asynchronous promises or callbacks, only one JavaScript expression is executed at a time. The CPU profile collects about 10,000 samples per second to tell you which expression--if any--is being run at that moment.
* **Heap Profile**: A heap profile tells you how memory is allocated over time in your program. Allocating memory can be costly, and reducing the amount of memory your code allocates can lead to performance wins.
* **Heap Snapshot**: A heap snapshot is an instantaneous view of where your program has allocated memory. If you notice your program is using a lot of RAM and want to find out where it's coming from, a heap snapshot can be useful. Note that collecting a heap snapshot can take several minutes for more complex programs.
* **Performance Trace**: A performance trace records everything the browser does while your app runs, like the **Performance** panel in the browser developer tools. Besides JavaScript, it shows how the page loads, renders, and paints, and how it responds to user interactions. Performance traces are only available when you debug a [browser app](/docs/nodejs/browser-debugging.md).

## Collecting a profile

To collect a profile, you'll need to be debugging your program. Once you are, you can collect a profile through a few methods:

* Using the 'record' button in the **Call Stack** view. This allows you to take CPU profiles, heap profiles, heap snapshots, and, for browser apps, performance traces.
* By calling `console.profile()` in your program. This will collect a CPU profile.

### Using the record button

Once you're debugging, switch to the Run and Debug view (`kb(workbench.view.debug)`), and find the **Call Stack** view. Hover over the session you want to debug, and select the **Take Performance Profile** button. You can also run this command from the Command Palette (`kb(workbench.action.showCommands)`).

![Screenshot showing the button](images/profiling/take-profile.png)

{% data variables.product.prodname_vscode_shortname %} will then ask what [type of performance](#types-of-profiles) profile you'd like to take; pick the one that's relevant for you. When you debug a browser app, **Performance Trace** is the default. Node.js programs don't support performance traces, so **CPU Profile** is the default for them.

![Screenshot showing the Type of profile Quick Pick, with Performance Trace selected by default.](images/profiling/profile-type-quick-pick-2026121801.png)

Finally, {% data variables.product.prodname_vscode_shortname %} will ask when you want to stop taking a profile. You can choose to either:

* Take the profile until you stop it manually.
* Take the profile for a set duration.
* Take the profile until you hit a certain breakpoint.

If you chose the first option, you can stop the profile by clicking the big red "record" icon shown in the debug toolbar. After the profile is collected, the [profile viewer](#analyzing-a-profile) will open automatically. Performance traces are saved as `Trace-<timestamp>.json.gz` files and open in the [timeline view](#timeline-view) if you have the flame chart extension installed, or in the table view otherwise.

### Using console.profile

You can manually instrument your code using calls to `console.profile` to start a profile, and `console.profileEnd` to stop a profile. A CPU profile will be collected between these two call sites.

```js
console.profile();
doSomeVeryExpensiveWork();
console.profileEnd();
```

The resulting `.cpuprofile` will be saved in your workspace folder automatically. You can select that file to open it in the built-in [profile viewer](#analyzing-a-profile).

## Analyzing a profile

### Table view

{% data variables.product.prodname_vscode_shortname %} has an integrated visualizer that supports viewing JavaScript `.cpuprofile`, `.heapprofile`, and `.heapsnapshot` files, and performance traces. When you open one of these files, you will first be presented with a table view that looks something like this:

![Screenshot showing the profile table with the Bottom-Up view of a CPU profile and the callers and callees of a selected function.](images/profiling/profile-table-2026121801.png)

This is the default **bottom-up** view of your program. Each row represents a function in your program, and by default they're ordered by how much time is spent in that specific function. This is also known as the "Self Time". The "Total Time" of a function is the sum of the time spent in that function and all functions that it calls. You can expand each table row to see where that function was called from. Select **Top-Down** to see the call tree from your program's entry points down instead. To see both the callers and the callees of a function, right-click its row, or select **Show callers & callees** at the end of the row.

For example, take the following code:

```js
function a() {
  doSomethingFor5Seconds();
  b();
}

function b() {
  doSomethingFor3Seconds();
}

a();
```

In this case, the Self Time for `a` would be 5 seconds and the Total Time for `a` is 8 seconds. Both the Self Time and Total Time for `b` is 3 seconds. Heap profiles operate the same way, but use Self Size and Total Size to indicate the amount of memory that was allocated in each function, or its callees.

Heap snapshots open in a table that groups the objects in memory by their constructor, like the **Memory** panel in the browser developer tools. The "Retained Size" of an object is the amount of memory that would be freed if the object was deleted. Select an object to see what keeps it in memory in the **Retainers** pane.

![Screenshot showing a heap snapshot grouped by constructor, with the retainers of a selected object.](images/profiling/heap-snapshot-table-2026121801.png)

### Flame view

The table view is nice for certain cases, but often you may want to see a more visual representation of the profile. You can do this by clicking the flame 🔥 icon in the top right-hand side of the table view. If you have not already, you'll be prompted to install an additional extension that provides the flame view editor.

![Screenshot showing the flame chart of a heap profile, with the details of a selected function below the chart.](images/profiling/heap-profile-2026121801.png)

This might look confusing initially, but fear not, we'll make sense of it!

For CPU profiles, the horizontal axis is the timeline of the profile, allowing you to see what your program was doing at each moment in time. For heap profiles, the horizontal axis is the total memory allocated by the program.

Each bar, or 'flame', in the graph, is a call stack. The outermost, top-level function call (or, the 'bottom' of the call stack) is show at the top of the editor, and the functions that it calls are shown below. The width of the bar is determined by its Total Time or Total Memory.

Select an entry in the flame graph to view more information about it, such as its size or time and its call stack, below the chart. Double-click an entry to zoom in on it, or hold `kbstyle(Ctrl)` (`kbstyle(Cmd)` on macOS) and select an entry to open its source. You can zoom in and out with the zoom buttons in the toolbar or the mouse wheel, and drag anywhere on the chart to navigate if you've zoomed in. Select **Mouse and keyboard shortcuts** in the toolbar to see all the ways to navigate the chart.

### Left-heavy view

If you're working with a CPU profile, there's a good chance the flame graph you're looking at is not as understandable as the one above. You might have lots of individual call stacks that look like this:

![Screenshot showing a noisy CPU profile of a Node.js server in the chronological flame view.](images/profiling/cpu-profile-noise-2026121801.png)

For easier analysis, {% data variables.product.prodname_vscode_shortname %} provides a "left-heavy" view that groups all similar call stacks together. Select **Left Heavy** in the toolbar to switch to it, and **Chronological** to switch back.

![Screenshot showing the Chronological and Left Heavy toggle in the flame view toolbar.](images/profiling/toggle-button-2026121801.png)

This switches from a chronological view of the profile to something more similar to the Heap Profile. The horizontal axis is still the total profile duration, but each bar represents the Total Time of that function call across **all** times it was called from that stack.

![Screenshot showing the same CPU profile in the left-heavy view, with similar call stacks grouped together.](images/profiling/cpu-profile-nice-2026121801.png)

This view is much more useful for certain applications, such as servers, where individual calls may be relatively fast, but you want to find out what were the overall most costly functions across many invocations.

### Timeline view

Performance traces contain more than JavaScript call stacks. In the table view, a trace shows the call tree of one thread at a time, which you can choose with the thread picker. To see everything the browser did, select the flame 🔥 icon to open the trace in the timeline view, which works like the **Performance** panel in the browser developer tools.

![Screenshot showing a performance trace in the timeline view, with page timings, interactions, the main thread, and a summary of where time was spent.](images/profiling/trace-timeline-2026121801.png)

The timeline shows the activity of each thread over time, along with page timings such as First Contentful Paint (FCP) and Largest Contentful Paint (LCP), your `performance.mark()` and `performance.measure()` calls, user interactions, and long tasks. Select an event, or zoom in on a time range by dragging across the overview at the top, and then use the **Summary**, **Bottom-Up**, and **Call Tree** tabs below the timeline to see where the time was spent.

You can also open traces that you saved from the **Performance** panel in the browser developer tools. Files named `Trace-*.json` or `Trace-*.json.gz` open in the profile viewer automatically. For other trace files, right-click the file in the Explorer view and select **Open as Browser Performance Trace**.
