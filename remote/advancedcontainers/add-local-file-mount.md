---
Order: 4
Area: advancedcontainers
TOCTitle: Add local file mount
PageTitle: Add local file mount to a container
ContentId: 1a14ff36-13ea-40ec-acc9-16bd0d6725f6
MetaDescription: Add local file mount to a container
DateApproved: 11/25/2026
---
# Add another local file mount

> **Note:** Mounting the local file system is not supported in GitHub Codespaces. See [developing inside a container on a remote Docker host](/remote/advancedcontainers/develop-remote-host.md) for information on mounting remote folders in this scenario.

> [!CAUTION]
> A bind mount gives container processes access to the mounted host files. Mount only the narrow, non-sensitive folder that the container needs, and make the mount read-only unless the container must modify the files. Don't mount your entire home folder or credential folders such as `.ssh`.

You can add a volume bound to any local folder by using the following appropriate steps, based on what you reference in `devcontainer.json`:

* **Dockerfile or image**: Add the following to the `mounts` property (VS Code 1.41+) in this same file:

    ```json
    "mounts": [
      "source=/local/source/path/goes/here,target=/target/path/in/container/goes/here,type=bind,consistency=cached"
    ]
    ```

    You can also reference local environment variables or the local path of the workspace. For example, this bind mounts a non-sensitive `project-data` subfolder in the user's home folder as read-only, and a subfolder in the workspace to a different location:

    ```json
    "mounts": [
        "source=${localEnv:HOME}${localEnv:USERPROFILE}/project-data,target=/host-project-data,type=bind,readonly,consistency=cached",
        "source=${localWorkspaceFolder}/app-data,target=/data,type=bind,consistency=cached"
    ]
    ```

### Video: Add additional folders from your local machine to a dev container

[![Watch How to add a folder from your local file system to a dev container on YouTube (opens in new tab).](images/add-local-file-mount/youtube-L1-dx-ZD0Ao.jpg)](https://www.youtube.com/watch?v=L1-dx-ZD0Ao)

<br><br>

* **Docker Compose:** Update (or [extend](/docs/devcontainers/create-dev-container.md#extend-your-docker-compose-file-for-development)) your `docker-compose.yml` with the following for the appropriate service:

    ```yaml
    version: '3'
    services:
      your-service-name-here:
        volumes:
          - /local/source/path/goes/here:/target/path/in/container/goes/here:cached
          - ~/project-data:/host-project-data:ro,cached
          - ./data-subfolder:/data:cached
         # ...
    ```

If you've already built the container and connected to it, run **Dev Containers: Rebuild Container** from the Command Palette (`kbstyle(F1)`) to pick up the change. Otherwise run **Dev Containers: Open Folder in Container...** to connect to the container.
