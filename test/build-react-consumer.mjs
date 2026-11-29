import { build } from 'vite';

// Exercise the distributed React entry and CSS, not just the source demo.
export default async function buildReactConsumer() {
  await build({ configFile: 'test/react-consumer.config.js' });
}
