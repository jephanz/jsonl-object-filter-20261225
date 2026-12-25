# JSONL Object Filter

[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/jephanz/jsonl-object-filter-20261225/badge.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/jephanz/jsonl-object-filter-20261225/rank.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/jephanz/jsonl-object-filter-20261225/reward.svg)](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

A make.fun competition entry. `main.ts` (Node 22, no arguments) reads
the single `/input/<id>.in` file and writes `/output/<id>.out`
containing only the lines that are exactly one JSON object
(RFC 8259), byte-for-byte as read, each followed by LF, in input
order. `MAKEFUN_INPUT_DIR` / `MAKEFUN_OUTPUT_DIR` override the
directories. Lines end only at LF (CR belongs to the line), a final
line without LF still counts, and an empty input produces an empty
output file. Approach: split the raw bytes on LF, strict-decode each
line as UTF-8, `JSON.parse` it, and keep the original bytes only when
the result is a non-null, non-array object — never re-serialized.
