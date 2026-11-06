# Book image redraws

After completing each book's redraw:

1. Verify every image link uses the new artwork and every referenced image loads.
2. Identify that book's exact original image paths, including historical names. Use `git filter-branch` to remove them from all local branches and tags, keeping new artwork and other books intact.
3. Remove the backup refs created by that rewrite, expire the affected reflogs, and prune the old image objects. Preserve unrelated work and pre-existing unrelated unreachable objects. Verify the original image paths and blobs are absent from Git history and its object store.
4. Commit the completed book, new artwork, and related review records. Include only files belonging to that work.

The user has explicitly authorized this history rewrite and commit after every completed book. This does not authorize rewriting a remote repository.
