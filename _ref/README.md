# The Cube

[Open the saved preview](http://lexicon.test/_ref/the-cube/index.html) or read the [original snapshot notes](the-cube/README.md). The snapshot preserves the original names and paths. Use the commands below from the Lexicon project root.

## Verify the snapshot and archive

```sh
node _ref/the-cube/restore.mjs --verify
shasum -a 256 -c _ref/the-cube-v1.tar.gz.sha256
```

## Restore a working copy

Choose a new or empty directory outside the snapshot.

```sh
node _ref/the-cube/restore.mjs /absolute/path/to/the-cube-copy
```

The original renderer, tests, and build scripts live in `the-cube/source/`. The current site builds and runs independently of this folder.
