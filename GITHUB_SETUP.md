# GitHub Setup Instructions for U-Ask Chatbot Automation

## Step 1: Create GitHub Repository

### Option A: Using GitHub Web Interface
1. Go to https://github.com/new
2. Fill in repository details:
   - **Repository name:** `uask-playwright-automation`
   - **Description:** Automated end-to-end testing for UAE Government's U-Ask chatbot using Playwright
   - **Public/Private:** Choose based on your preference (Public is recommended for sharing)
   - **Initialize with:** Leave unchecked (we'll push existing code)
3. Click **Create repository**
4. Copy the repository URL (e.g., `https://github.com/YOUR_USERNAME/uask-playwright-automation.git`)

### Option B: Using GitHub CLI
```bash
gh repo create uask-playwright-automation --public --source=. --remote=origin --push
```

---

## Step 2: Initialize Git Locally

```bash
cd d:\projects\uask-playwright-automation\uask-playwright-automation

# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: U-Ask chatbot automation framework with Playwright"
```

---

## Step 3: Connect to GitHub Remote

Replace `YOUR_USERNAME` with your GitHub username:

```bash
# Add remote repository
git remote add origin https://github.com/YOUR_USERNAME/uask-playwright-automation.git

# Rename branch to main (if needed)
git branch -M main

# Push to GitHub
git push -u origin main
```

---

## Step 4: Verify on GitHub

1. Go to your repository on GitHub: `https://github.com/YOUR_USERNAME/uask-playwright-automation`
2. Confirm all files are uploaded
3. README.md should display properly

---

## Complete Command Sequence (Copy-Paste Ready)

```powershell
# Navigate to project
cd d:\projects\uask-playwright-automation\uask-playwright-automation

# Initialize git
git init
git add .
git commit -m "Initial commit: U-Ask chatbot automation framework with Playwright"

# Add remote (replace YOUR_USERNAME)
git remote add origin https://github.com/YOUR_USERNAME/uask-playwright-automation.git
git branch -M main
git push -u origin main
```

---

## What Gets Uploaded

✅ **Included:**
- All test files (`.spec.js`)
- Configuration files (playwright.config.js, package.json)
- Test data (test-data.json)
- Utils and helpers
- README.md, LICENSE, .gitignore
- Documentation

❌ **Excluded (via .gitignore):**
- `node_modules/` (dependencies)
- `package-lock.json` (generated)
- `test-results/` (test artifacts)
- `playwright-report/` (test reports)
- `.env` files (secrets)

---

## Setup Instructions for Others (after cloning)

Create a `SETUP.md` file for people who clone your repository:

```markdown
# Getting Started

1. Clone the repository:
   \`\`\`bash
   git clone https://github.com/YOUR_USERNAME/uask-playwright-automation.git
   cd uask-playwright-automation
   \`\`\`

2. Install dependencies:
   \`\`\`bash
   npm install
   npx playwright install
   \`\`\`

3. Run tests:
   \`\`\`bash
   npm test
   npm run test:headed
   npm run test:capture
   \`\`\`

4. View report:
   \`\`\`bash
   npm run report
   \`\`\`
```

---

## Updating Code (Future Changes)

```bash
# Make changes to files

# Check status
git status

# Stage changes
git add .

# Commit changes
git commit -m "Description of changes"

# Push to GitHub
git push origin main
```

---

## GitHub Best Practices

### Branch Strategy
```bash
# Create feature branch
git checkout -b feature/new-test

# Make changes and commit
git add .
git commit -m "Add new security test"

# Push feature branch
git push origin feature/new-test

# Create Pull Request on GitHub to merge into main
```

### Common Commands
```bash
# See git history
git log

# Check current status
git status

# See differences
git diff

# Pull latest changes
git pull origin main

# Delete local branch
git branch -d feature/old-feature

# Delete remote branch
git push origin --delete feature/old-feature
```

---

## GitHub Settings to Configure

1. **Repository Settings** → **General**
   - Add topics: `playwright`, `automation`, `testing`, `e2e`, `chatbot`
   - Enable GitHub Pages (optional)

2. **Security** → **Secrets and variables**
   - Add environment variables if needed (none currently required)

3. **Actions** → **Set up workflow**
   - Optional: Create CI/CD pipeline to run tests automatically

4. **Collaborators**
   - Add team members who should have access

---

## Troubleshooting

### Error: "fatal: not a git repository"
```bash
git init
```

### Error: "could not read Username"
```bash
# Configure git credentials
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

### Error: "origin already exists"
```bash
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/uask-playwright-automation.git
```

### Pushed to wrong branch
```bash
# Create PR on GitHub to merge into main
# Or delete remote branch and repush to main
git push origin main
```

---

## Next Steps

✅ Create GitHub repository
✅ Push code using commands above
✅ Add collaborators if needed
✅ Create pull request template (optional)
✅ Set up CI/CD with GitHub Actions (optional)
✅ Share repository URL with team

---

## Sample Repository URL Structure
```
https://github.com/YOUR_USERNAME/uask-playwright-automation
                    ↑                   ↑
                Your GitHub          Repository
                username             name
```

**Questions?** Check GitHub docs: https://docs.github.com
