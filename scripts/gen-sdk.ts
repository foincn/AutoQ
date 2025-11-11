import { execSync } from 'node:child_process';
import path from 'node:path';

const openapiPath = path.resolve('serverless/openapi.yaml');
const generators = [
  { name: 'typescript-fetch', output: 'generated/sdk-web' },
  { name: 'typescript-axios', output: 'generated/sdk-miniapp' },
  { name: 'typescript-react-query', output: 'generated/sdk-react-native' },
];

generators.forEach((generator) => {
  const cmd = `npx openapi-generator-cli generate -g ${generator.name} -i ${openapiPath} -o ${generator.output}`;
  console.log(`Running: ${cmd}`);
  execSync(cmd, { stdio: 'inherit' });
});
