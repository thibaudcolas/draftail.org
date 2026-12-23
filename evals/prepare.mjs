import {
  appendFileSync,
  cpSync,
  mkdirSync,
  rmSync,
  writeFileSync,
} from "node:fs"
import path from "node:path"
import { fileURLToPath } from "node:url"

const root = fileURLToPath(new URL("..", import.meta.url))
const tasks = ["wagtail-chooser", "playground-entity", "playground-refresh"]
const arms = ["baseline", "docs", "skill", "docs+skill"]
const output = path.join(root, "evals/generated")
rmSync(output, { recursive: true, force: true })
for (const arm of arms) {
  for (const task of tasks) {
    const dest = path.join(output, arm, task)
    cpSync(path.join(root, "evals/tasks", task), dest, { recursive: true })
    const env = path.join(dest, "environment")
    mkdirSync(path.join(env, "context"), { recursive: true })
    for (const file of ["package.json", "package-lock.json"]) {
      cpSync(path.join(root, "evals/runtime", file), path.join(env, file))
    }
    writeFileSync(
      path.join(env, "context/AGENTS.md"),
      "# Task workspace\n\nImplement the requested function. Reference material, if supplied, is in /app/docs and /app/.agents/skills.\n",
    )
    if (arm.includes("docs")) {
      for (const dir of ["introduction", "reference", "guides", "draft-js"]) {
        cpSync(
          path.join(root, "docs", dir),
          path.join(env, "context/docs", dir),
          { recursive: true },
        )
      }
    }
    if (arm.includes("skill")) {
      cpSync(
        path.join(root, "skills/draftail"),
        path.join(env, "context/.agents/skills/draftail"),
        { recursive: true },
      )
    }
    writeFileSync(
      path.join(env, "Dockerfile"),
      `FROM node:22.14.0-bookworm-slim\nRUN apt-get update && apt-get install -y --no-install-recommends git ca-certificates curl && rm -rf /var/lib/apt/lists/*\nWORKDIR /app\nCOPY package*.json ./\nRUN npm ci --ignore-scripts --no-audit --no-fund\nCOPY context/ ./\n`,
    )
    writeFileSync(
      path.join(dest, "task.toml"),
      `version = "1.0"\n[metadata]\nauthor_name = "Draftail contributors"\ndifficulty = "medium"\ncategory = "software-engineering"\ntags = ["draftail", "${task}", "${arm}"]\n[agent]\ntimeout_sec = 600\n[verifier]\ntimeout_sec = 60\n[environment]\nbuild_timeout_sec = 600\ncpus = 1\nmemory_mb = 2048\nstorage_mb = 4096\n`,
    )
    if (arm.includes("skill")) {
      appendFileSync(
        path.join(dest, "task.toml"),
        'skills_dir = "/app/.agents/skills"\n',
      )
    }
    writeFileSync(
      path.join(dest, "solution/solve.sh"),
      "#!/bin/bash\nset -eu\ncp /solution/answer.cjs /app/answer.cjs\n",
    )
    writeFileSync(
      path.join(dest, "tests/test.sh"),
      '#!/bin/bash\nset -eu\nmkdir -p /logs/verifier\nprintf "0\\n" > /logs/verifier/reward.txt\nif node --test /tests/test.cjs > /logs/verifier/tests.log 2>&1; then\n  printf "1\\n" > /logs/verifier/reward.txt\nfi\ncat /logs/verifier/tests.log\n',
    )
  }
}
console.log(`Prepared ${tasks.length * arms.length} Harbor tasks in ${output}`)
