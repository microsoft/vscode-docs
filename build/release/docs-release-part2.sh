#!/bin/bash
# Prepare a new VS Code Insiders release (Part 2)
# Usage: ./build/release/docs-release-part2.sh <version> <nextReleaseDate>
#
# Example:
#   ./build/release/docs-release-part2.sh 1.114.0 2026-05-07

set -e

show_help() {
    cat << EOF
Usage: ./build/release/docs-release-part2.sh <version> <nextReleaseDate>

Optimizes media content for the current release and creates Insiders release
notes for the next version.

Steps performed:
  1. Optimize PNG images in the release-notes media folder (convert to WebP)
  2. Optimize MP4 videos in the release-notes media folder
  3. Create Insiders release notes for the next version
  4. Generate the social image for the next version

Before making changes, the script checks that Node.js and sharp can render
text to WebP. In WSL, it can use Windows Node.js for Step 4 if the current
runtime fails this check and node.exe can render from the same checkout.

Arguments:
  version         The current release version (e.g. 1.114.0)
  nextReleaseDate The next release date in YYYY-MM-DD format (e.g. 2026-05-07)

Options:
  -h, --help      Show this help message

Derived values:
  releaseNumber     Extracted from version (e.g. 1.114.0 → 114)
  mediaFolder       release-notes/images/1_<releaseNumber>
  nextReleaseNumber releaseNumber + 1 (e.g. 115)
  nextVersion       1.<nextReleaseNumber>.0 (e.g. 1.115.0)
  nextMilestone     v<nextVersion> (e.g. v1.115.0)
  lastUpdated       Today's date (for Insiders release notes)

Example:
  ./build/release/docs-release-part2.sh 1.114.0 2026-05-07
EOF
}

check_social_image_runtime() {
    "$1" -e '
        require("sharp")({ text: { text: "VS Code" } }).webp().toBuffer().catch(error => {
            console.error(error);
            process.exitCode = 1;
        });
    '
}

# Check for help flag
if [[ "$1" == "-h" || "$1" == "--help" ]]; then
    show_help
    exit 0
fi

# Validate arguments
if [ "$#" -ne 2 ]; then
    echo "Error: Expected 2 arguments, got $#."
    echo "Usage: ./build/release/docs-release-part2.sh <version> <nextReleaseDate>"
    echo "Run with --help for more information."
    exit 1
fi

VERSION="$1"
NEXT_RELEASE_DATE="$2"

# Validate version format (e.g. 1.114.0)
if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
    echo "Error: version must be in the format X.Y.Z (e.g. 1.114.0)."
    exit 1
fi

# Validate date format (YYYY-MM-DD)
if [[ ! "$NEXT_RELEASE_DATE" =~ ^[0-9]{4}-[0-9]{2}-[0-9]{2}$ ]]; then
    echo "Error: nextReleaseDate must be in YYYY-MM-DD format (e.g. 2026-05-07)."
    exit 1
fi

# Derive values from current version
RELEASE_NUMBER=$(echo "$VERSION" | cut -d. -f2)
MEDIA_FOLDER="release-notes/images/1_${RELEASE_NUMBER}"

# Calculate next version
NEXT_RELEASE_NUMBER=$((RELEASE_NUMBER + 1))
NEXT_VERSION="1.${NEXT_RELEASE_NUMBER}.0"
NEXT_MILESTONE="$NEXT_VERSION"
LAST_UPDATED=$(date +%Y-%m-%d)

# Determine the script directory and project root
SCRIPT_DIR="$(cd "$(dirname "$0")" && pwd)"
ROOT_DIR="$(cd "$SCRIPT_DIR/../.." && pwd)"

echo "=== VS Code Release Preparation (Part 2 — Insiders) ==="
echo ""
echo "  Current version:      $VERSION"
echo "  Release number:       $RELEASE_NUMBER"
echo "  Media folder:         $MEDIA_FOLDER"
echo ""
echo "  Next version:         $NEXT_VERSION"
echo "  Next release number:  $NEXT_RELEASE_NUMBER"
echo "  Next release date:    $NEXT_RELEASE_DATE"
echo "  Next milestone:       $NEXT_MILESTONE"
echo "  Last updated:         $LAST_UPDATED"
echo ""

cd "$ROOT_DIR"

if ! command -v node >/dev/null; then
    echo "Error: Node.js is required to create the Insiders release notes. Install Node.js 20.19 or later." >&2
    exit 1
fi

SOCIAL_IMAGE_NODE=node
if ! runtime_error=$(check_social_image_runtime node 2>&1); then
    if [[ -n "${WSL_DISTRO_NAME:-}" ]] && command -v node.exe >/dev/null; then
        if windows_error=$(check_social_image_runtime node.exe 2>&1); then
            SOCIAL_IMAGE_NODE=node.exe
            echo "Using Windows Node.js for Step 4 because WSL Node.js cannot render the social image."
            echo ""
        else
            runtime_error+=$'\n'"Windows Node.js: $windows_error"
        fi
    fi
    if [[ "$SOCIAL_IMAGE_NODE" == node ]]; then
        printf 'Error: Cannot render the release social image with sharp.\n%s\n' "$runtime_error" >&2
        echo "Use Node.js 20.19 or later and run npm ci in a checkout with dependencies installed for your OS." >&2
        exit 1
    fi
fi

# Step 1: Optimize images
echo "--- Step 1: Optimize images ---"
if [ -d "$MEDIA_FOLDER" ]; then
    bash "$ROOT_DIR/build/assets/optimize-images.sh" "$MEDIA_FOLDER"
else
    echo "Skipping: Media folder not found ($MEDIA_FOLDER)"
fi
echo ""

# Step 2: Optimize videos
echo "--- Step 2: Optimize videos ---"
if [ -d "$MEDIA_FOLDER" ]; then
    bash "$ROOT_DIR/build/assets/optimize-videos.sh" "$MEDIA_FOLDER"
else
    echo "Skipping: Media folder not found ($MEDIA_FOLDER)"
fi
echo ""

# Step 3: Create Insiders release notes
echo "--- Step 3: Create Insiders release notes ---"
node "$SCRIPT_DIR/create-release-notes.js" --insiders "$NEXT_RELEASE_NUMBER" "$NEXT_RELEASE_DATE" "$NEXT_MILESTONE" "$LAST_UPDATED"
echo ""

# Step 4: Generate social media image for Insiders release
echo "--- Step 4: Generate social media image ---"
"$SOCIAL_IMAGE_NODE" build/assets/generate-social-image.js "1.$NEXT_RELEASE_NUMBER"
echo ""

echo "=== Release preparation (Part 2) complete ==="
