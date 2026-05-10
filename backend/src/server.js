const createApp = require('./app');
const environment = require('./config/environment');

const app = createApp();

app.listen(environment.port, () => {
  console.log(`API de citas medicas escuchando en http://localhost:${environment.port}`);
});
