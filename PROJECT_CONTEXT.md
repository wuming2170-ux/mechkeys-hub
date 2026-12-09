# PROJECT_CONTEXT.md

Last Updated: 2026-12-09
Current Phase: Product Data Trust Audit & Remediation

## Site Identity

MechKeysHub is a mechanical keyboard information site focused on structured, trustworthy comparison and guide content. The project emphasizes stable technical SEO foundations, clean canonical signals, and a preview-first publishing workflow.

## Strategic Direction

The technical SEO stabilization baseline is complete. The near-term strategy is to preserve that baseline while prioritizing product data trust audits and separately authorized remediation.

Roadmap retained: Compare Expansion and TKL content upgrades are deferred during the current phase. Resume only after a separately confirmed scope.

## Current Phase

Product Data Trust Audit & Remediation

This phase prioritizes a site-wide read-only product data trust audit, brand directory and Sitemap SEO audits, and Leopold V2 restoration of verified affiliate products. Audit findings and pending work do not authorize implementation; remediation requires a separately confirmed scope. Page content, SEO metadata, URLs, and production publishing remain protected unless explicitly approved.

## Milestone Log

- Previous phase: Compare Expansion Readiness (established 2026-06-04); superseded by Product Data Trust Audit & Remediation on 2026-12-09. Historical work remains recorded in CHANGELOG_AI.md.

- Domain unification completed. Status: Done.
- Canonical cleanup completed. Status: Done.
- Sitemap cleanup completed. Status: Done.
- Robots cleanup completed. Status: Done.
- Metadata P0/P1 cleanup completed. Status: Done.
- AGENTS.md established. Status: Done.
- PROJECT_CONTEXT.md established. Status: Done.
- CHANGELOG_AI.md established. Status: Done.
- Preview-first workflow established. Status: Done.
- GitHub + Vercel workflow established. Status: Done.
- Local repository cleanup completed for unused `ozon*` files and future `extract*` residues. Status: Done.

## Current Priorities

| Priority | Owner | Status |
| --- | --- | --- |
| Preserve the completed technical SEO baseline during product data trust audits and authorized remediation. | Codex | Active |
| 全站商品数据可信度只读审计。 | Codex | Pending |
| 品牌目录及 Sitemap SEO 审计。 | Codex | Pending |
| Leopold V2 真实联盟商品恢复（验证后、另行确认实施范围）。 | Codex | Pending |
| Keep all future changes preview-first before any production release. | Codex | Active |
| Keep `CHANGELOG_AI.md` updated after important project work. | Claude / ChatGPT / Codex | Active |
| Compare Expansion and TKL content upgrades: retained roadmap, deferred during this phase. | Claude / ChatGPT / Codex | Deferred |
| Domain unification, canonical cleanup, sitemap cleanup, robots cleanup, metadata P0/P1 cleanup, governance setup, and local repository cleanup. | Claude / ChatGPT / Codex | Done |

## Do Not Do List

- Do not modify page content during Product Data Trust Audit & Remediation unless explicitly requested.
- Do not modify SEO content, metadata, canonical rules, or sitemap behavior unless explicitly requested.
- Do not modify AGENTS.md unless explicitly requested.
- Do not publish to Production without explicit approval.
- Do not create extra project files outside the requested scope.

## AI Collaboration Model

### Claude 职责

- Own high-level structure, strategic framing, and phase definition.
- Define and confirm project context models before implementation work begins.

### ChatGPT 职责

- Support reasoning, review, content planning, and cross-checking of project direction.
- Help maintain clarity between current stabilization work and future expansion work.

### Codex 职责

- Implement confirmed file-level changes in the repository.
- Respect AGENTS.md and the preview-first workflow.
- Commit, push, and create Vercel Preview deployments when requested.
- Avoid Production deployment unless explicitly approved.

### File Authority

- AGENTS.md is the operational authority for repository workflow and agent behavior.
- PROJECT_CONTEXT.md is the project context authority for current phase, priorities, milestones, and collaboration model.
- Page files, product data, and SEO files require an explicitly confirmed implementation scope before modification.


## Leopold Brand Trust V1 — Current Release and Follow-up (2026-12-08)

- 根据用户提供的发布及最终审核结果：Production 已上线，Commit `46b3c4bad4105c180170c0a03a3c42bf81d99756`。
- ChatGPT 最终审核：**PASS WITH FOLLOW-UP**；核心验收通过，浏览器错误 0。保留当前 Production，无需回滚。
- `/brand/` 缺失于 sitemap 为历史遗留问题；官方参考链接 Production HTTP 未复测，不能记为已通过。
- 网络故障及实际浏览器验收操作规范见 `PROJECT_RULES.md` 第十一、十二节。

### 后续待办（待处理）

- [ ] 全站商品数据可信度只读审计。
- [ ] `/brand/` 与 `/brands.html` 的 SEO 关系审计。
- [ ] Sitemap 生成机制及 URL 完整性审计。
- [ ] 品牌目录重复分类及商品数量审计。
- [ ] Leopold V2 真实联盟商品恢复（验证后再恢复）。
- [ ] 补测官方参考链接的 Production HTTP 状态。

以上待办为记录，不代表已授权修改站点或发布。
