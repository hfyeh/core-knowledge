# 原圖歷史清除與提交

**只在使用者明確要求清除原圖歷史時使用本文件。** 預設完成流程不做 filter-branch，直接 `prepare-complete` 後提交（見 SKILL.md 第 12 點）。

使用者授權的正確順序是：**新圖與原 Markdown 驗收 → 本機歷史清除 → scoped commit**。不能先刪原圖再繪製，也不能刪工作目錄就宣稱從 history 移除。不要將原圖重新存成 archive、backup bundle 或新 commit。

## 唯讀規劃

先將本書所有舊圖的精確 repo-relative 路徑填入 manifest 的 `original_paths`，只列檔案，不把共同 images 上層資料夾整個列入。外部 URL 沒有本機 Git 物件，記錄為不適用；原圖不在 Git 歷史時不必虛構 rewrite。

```sh
python3 "$skill_dir/scripts/purge.py" --repo "$repo_root" plan --manifest '<manifest>' --output '<book-artifact-dir>/purge-plan.json'
```

讀取規劃結果再 apply：

- 工具掃描所有本機 refs 可達 commit 的 tree，列出路徑的所有 blob 版本，檢查相同 blob 是否以其他名稱存在。出現 historical alias／shared 路徑時，辨認是否真為同一本書的舊名：只有核實屬於本書的別名才加入清除清單後重做 plan。其他書共用的圖不能直接刪；先保存本書成果、提出需協調的具體消費者，不跳過此書冒稱完成。
- 檢查仍使用這些路徑的其他 Markdown。檔名、alt 不可靠，不等於可忽略 shared consumers。
- 檢查 refs、其他 worktree、merge/rebase、dirty tracked／staged、untracked 工作。`owned_tracked_paths` 只列本 run 的確切已修改檔案，常見為本書、registry、manifest 與本書已追蹤的驗收紀錄（HTML 產物不追蹤）。不要為了通過檢查把無關檔案宣告為 own。
- helper 支援一般本機 branches／tags；遇到 remote-tracking refs、既有 `refs/original`、signed tags 或其他 worktree 需先檢視影響，再制定相符的本機方案，不使用 `--force` 解決未知狀態。遠端 push／force-push 另需明確指示。重寫會改變 commit IDs，重建 annotated tags 也可能失去簽章，不能宣稱保留原簽章。
- 已核對本機 remote-tracking refs 的 tip 與影響範圍後，可對 `plan` 明確加上 `--rewrite-local-remote-tracking`，將它們納入同一次本機精確路徑重寫；plan／audit 會列出這些參照。此選項不會 fetch、push 或改動遠端設定。未知參照與 `refs/original` 仍會被拒絕。
- 原圖若是 data URI／嵌在 Markdown 中，檔案 path filter 不會清掉影像內容。需要受限於那些 text blobs 的 filter-branch 文字轉換及 fixture 驗證，不能只套用本 helper 或提交含 payload 的 before 快照。

## 執行

```sh
python3 "$skill_dir/scripts/purge.py" --repo "$repo_root" apply --plan '<purge-plan.json>' --audit '<book-artifact-dir>/history-cleanup.json'
```

Git metadata 寫入在 sandbox 內被限制時，對這條已授權的命令使用正式 escalation；不要用其他通道繞過工具拒絕。

helper 的操作順序：

1. 重查 refs 與 index，拒絕未知 staged／dirty tracked 工作及並行 Git 操作。未追蹤且不屬於本書的檔案原樣保留。
2. 將本 run 的修改檔案／模式與 hash 保存在 Git metadata 下的私有 `redraw-checkpoints/<run-id>/`，而非 stash。stash 會攜帶含原圖的舊 tree，讓清除失敗。
3. 保護 rewrite 前已存在、與目標無關的 unreachable blobs。若出現預存 unreachable commit／tree 或 reflog-only history，helper 在 mutation 前停止，需先制定不保留原圖的恢復資料保護方案，不能直接 `gc --prune=now` 丟掉其他工作。
4. 暫時 restore 本 run 自己的 tracked 修改，使 filter-branch 所需狀態成立。執行精確檔案 pathspec 的 `git rm -q --cached --ignore-unmatch` index filter，`git filter-branch --prune-empty --tag-name-filter cat -- --all`。原圖像素不需開啟。完整 log 存 checkpoint，避免每個 commit 重複輸出所有檔名。
5. 即使 filter-branch 回傳錯誤，也先恢復本 run 自己的工作檔。比較每個 ref 清除路徑以外的 tree digest，確保其他內容不變。
6. 只移除本次產生的 rewrite backup refs，expire 經過保護的本機 reflogs，執行 GC/prune，再恢復預存的無關 unreachable blobs。
7. 驗證 `git log --all -- <old-files>` 為空、每個舊 blob 的 `git cat-file -e` 失敗、backup refs 已清除、保護物件與本次工作仍在；成功才寫 audit、移除本 run checkpoint／lock。

## 中斷恢復

若 `redraw-cleanup.lock` 或 checkpoint 已存在，不盲目重新 apply、不刪掉鎖重試。新 session 先讀 `state.json`、`plan.json`、`working-files.json`、`filter.log`，核對目前 refs／backup refs 與工作檔 hash：

- `prepared` 且 refs 未變：確保本 run 工作檔已還原，保留原圖，排除失敗原因後才重新規劃。
- refs 已改變或 `rewritten`：比較 plan 的 outside-tree digests 與現有 refs，核實工作檔還原後，接續 backup-ref／reflog／GC 階段；不再重跑繪圖或整段 rewrite。
- GC／audit 中斷：由 plan 的完整 `original_blob_ids` 驗證哪些仍存在；checkpoint 的 `blob-*` 只用來恢復原先無關物件。保留 checkpoint 直到所有驗證完成。不要建立指回含原圖舊 commits 的恢復 ref／bundle。

若資訊不足，保留檔案與證據回報具體阻礙。這是未完成 run，下次應續做；不能在 registry 標 complete 後跳到下一本。

## 提交

清除 audit 成功後，執行 `workflow.py prepare-complete`。將它輸出的 trailers 放入 commit body，並把同筆 registry、manifest、本書、新圖與驗收資料一起提交；HTML 留在忽略的 dist，由 Actions 自動建置部署。提交使用訊息檔 `git commit --file <message-file>`，避免 shell 引號問題。

先列 `git diff --cached --name-only` 驗證範圍；既有 `.pdf-pilot/`、`docx_export/`、`games/` 等其他工作不因這個流程被加入。保留文字快照的合法 Markdown 兩空白換行，不為 formatting check 改壞快照。

提交後檢查 index／owned tracked paths、本 run trailers、原圖 path／blob、Git integrity 與新圖引用。registry 以穩定 run ID 查 commit，不把目前 hash 當永久 ID。若 commit 失敗，下次 `next` 必須回到 `resume_commit`。
