// Copyright 2024 Chainguard
//
// Licensed under the Apache License, Version 2.0 (the "License");
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//      http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.

const util = require("util");
const exec = util.promisify(require("child_process").exec);
const { logger } = require("./logger");

/**
 * Get credentials using chainctl.
 *
 * @return {!Promise<string>} cred Access token.
 */
async function getCreds() {
  try {
    logger.log(`Retrieving credentials from chainctl...`);
    const creds = await getChainctlCredentials();
    return creds;
  } catch (err) {
    logger.debug(
      `Failed to retrieve credentials from chainctl: ${err.message}.`,
    );
    throw new Error(
      "Failed to get credentials. Please ensure chainctl is installed and authenticated.\n" +
        "Run: `chainctl auth login`",
    );
  }
}

/**
 * Retrieves the credentials from chainctl.
 *
 * @return {!Promise<string>} cred Access token.
 */
async function getChainctlCredentials() {
  const isWindows = process.platform === "win32";
  let chainctl = isWindows ? "chainctl.exe" : "chainctl";
  const { stdout, stderr } = await exec(
    `${chainctl} auth token --audience=libraries.cgr.dev`,
  );
  // the token from chainctl has a newline in the end
  return stdout.trim();
}

module.exports = {
  getCreds,
};
