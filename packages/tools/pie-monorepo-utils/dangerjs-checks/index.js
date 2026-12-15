import prTitle from './pr-title.js';
import webcMajorVersion from './webc-major-version.js';
import changesetFormat from './changeset-format.js';
import prCheckboxes from './pr-checkboxes.js';
import readmeStructure from './readme-structure.js';
import copilotInstructionsDrift from './copilot-instructions-drift.js';
import newPackageNpmSetup from './new-package-npm-setup.js';
import firstReleaseNpmSetup from './first-release-npm-setup.js';

export const checks = [
    prTitle,
    webcMajorVersion,
    changesetFormat,
    prCheckboxes,
    readmeStructure,
    copilotInstructionsDrift,
    newPackageNpmSetup,
    firstReleaseNpmSetup,
];
