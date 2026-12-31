function sanitizeLog(entry, disallowedCharacters) {
  for (let char of disallowedCharacters) {
    entry = entry.replaceAll(char, "#");
  }

  return entry;
}

function cleanLogs(logs, disallowedCharacters) {
  let totalCount = logs.length;
  let sanitizedCount = 0;
  let informationalCount = 0;

  for (let entry of logs) {

    if (entry.includes("$")) {
      return "Sanitizing stopped. Failure Reason: Fatal character occurred.";
    }

    if (entry.startsWith("/")) {
      informationalCount++;
      continue;
    }

    sanitizeLog(entry, disallowedCharacters);
    sanitizedCount++;
  }

  return `Total Entry Count: ${totalCount}. Sanitized Entry Count: ${sanitizedCount}. Informational Entry Count: ${informationalCount}. Finished sanitizing logs.`;
}

const disallowedCharacters = ["e", "E", "o", "r"];

let logs_1 = [
  "INFO: Server started on port 3000",
  "DEBUG: user=admin token=abc123 connected",
  "WARN: High memory usage detected at 87%"
];

let logs_2 = [
  "FATAL: System overload detected, shutting down",
  "DEBUG: token=def456$ refreshed for session",
  "ERROR: Null pointer exception in module auth"
];

let logs_3 = [
  "ERROR: Failed to connect to db, retry=3",
  "DEBUG: api_key=XYZ789 used in request",
  "/INFO: Cache cleared successfully",
  "WARN: Disk usage at 92%, threshold=90%",
  "/INFO: Disk usage stabilized"
];

console.log(cleanLogs(logs_1, disallowedCharacters));
console.log(cleanLogs(logs_2, disallowedCharacters));
console.log(cleanLogs(logs_3, disallowedCharacters));