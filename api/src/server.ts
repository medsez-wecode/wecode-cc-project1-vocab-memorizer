import { app } from './app';

const port = 3000;

// Start the server: listen for requests on the port.
app.listen(port, () => {
  console.log(`API listening on http://localhost:${port}`);
});
