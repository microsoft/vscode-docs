---
ContentId: E059E35A-8AD0-4D4A-9BE1-E23D45D75C1C
DateApproved: 12/15/2026
MetaDescription: Get {% data variables.product.prodname_vscode %} up and running on Raspberry Pi OS.
---
# {% data variables.product.prodname_vscode %} on Raspberry Pi

Although it's not officially supported, you can run {% data variables.product.prodname_vscode %} on [Raspberry Pi](https://www.raspberrypi.org) devices.

[![Raspberry Pi Logo](images/raspberry-pi-os/RPi-Logo-Landscape-Reg-SCREEN.png)](https://www.raspberrypi.org)

By downloading and using {% data variables.product.prodname_vscode %}, you agree to the [license terms](https://code.visualstudio.com/license) and [privacy statement](https://go.microsoft.com/fwlink/?LinkID=528096&clcid=0x409).

## Installation

{% data variables.product.prodname_vscode %} is officially distributed via the 64-bit [Raspberry Pi OS](https://www.raspberrypi.com/software/operating-systems/) (previously called Raspbian) APT repository.

> [!NOTE]
> 32-bit ARM Linux (armhf) is no longer supported after {% data variables.product.prodname_vscode_shortname %} release 1.150. See the [FAQ](/docs/supporting/faq.md#can-i-run-vs-code-on-32-bit-arm-linux) for details.

You can install it by running:

```bash
sudo apt update
sudo apt install code
```

### Running {% data variables.product.prodname_vscode_shortname %}

After installing the {% data variables.product.prodname_vscode_shortname %} package, you can run {% data variables.product.prodname_vscode_shortname %} by typing `code` in a terminal or launching it via the **Programming** menu.

![{% data variables.product.prodname_vscode %} under the Programming menu on Raspberry Pi](images/raspberry-pi-os/vscode-under-programming.jpg)

## Updates

Your Raspberry Pi should handle updating {% data variables.product.prodname_vscode_shortname %} in the same way as other packages on the system:

```bash
sudo apt update
sudo apt upgrade code
```

You can always check when a new release is available in our [Updates](/updates) page.

## System requirements

{% data variables.product.prodname_vscode_shortname %} is not officially supported on Raspberry Pi. Check our [community discussions](https://github.com/microsoft/vscode-discussions/discussions/2379) for information on platforms that are known to work.

## Next steps

Once you have installed {% data variables.product.prodname_vscode_shortname %}, these topics will help you learn more about it:

* [Additional Components](/docs/setup/additional-components.md) - Learn how to install Git, Node.js, TypeScript, and tools like Yeoman.
* [User Interface](/docs/editing/getting-started/userinterface.md) - A quick orientation to {% data variables.product.prodname_vscode_shortname %}.
* [User/Workspace Settings](/docs/configure/settings.md) - Learn how to configure {% data variables.product.prodname_vscode_shortname %} to your preferences through settings.
