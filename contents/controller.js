import { capitalize, extensionToName, fullName } from '../utils/helper.js';

export const basicControllerText = (fileName) => `
// ${extensionToName(fileName, 'Controller')} - A basic controller template
class ${fullName(capitalize(fileName.replace('Controller', '')), 'Controller')}{

}
`;
