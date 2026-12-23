function normalizeGitHubInput(rawInput) {
  const input = rawInput.trim();

  if (!input) {
    throw new Error("Please enter a GitHub username or repository.");
  }

  let path = input;

  const isGitHubUrl =
    /^https?:\/\//i.test(input) ||
    /^github\.com(\/|$)/i.test(input);

  if (isGitHubUrl) {
    try {
      const url = new URL(
        /^https?:\/\//i.test(input) ? input : `https://${input}`
      );

      if (url.hostname.toLowerCase() !== "github.com") {
        throw new Error("Please enter a valid GitHub URL.");
      }

      path = url.pathname;
    } catch {
      throw new Error("Please enter a valid GitHub URL.");
    }
  } else if (/^[a-z][a-z\d+.-]*:\/\//i.test(input)) {
    throw new Error("Please enter a valid GitHub URL.");
  }

  path = path.replace(/^\/+|\/+$/g, "");

  return path;
}

function isValidUsername(username) {
  return /^[a-z\d](?:[a-z\d-]{0,37}[a-z\d])?$/i.test(username);
}

function isValidRepoName(repo) {
  return /^[a-z\d._-]+$/i.test(repo);
}


export function parseGitHubInput(rawInput) {
  const path = normalizeGitHubInput(rawInput);

  const parts = path.split("/");

  // Profile: github.com/username
  if (parts.length === 1) {
    const username = parts[0];

    if (!isValidUsername(username)) {
      throw new Error("Invalid GitHub username.");
    }

    return {
      type: "user",
      username,
    };
  }

  // Repository: github.com/owner/repo
  if (parts.length === 2) {
    const [owner, repo] = parts;

    // Remove .git only from the end of the repository name
    const cleanRepo = repo.replace(/\.git$/i, "");

    if (!isValidUsername(owner)) {
      throw new Error("Invalid repository owner.");
    }

    if (!isValidRepoName(cleanRepo)) {
      throw new Error("Invalid repository name.");
    }

    return {
      type: "repo",
      owner,
      repo: cleanRepo,
    };
  }

  throw new Error("Enter a GitHub username or owner/repository.");
}
