import { AppDataSource } from "./config/data-source";
import { PORT } from "./config/envs";
import server from "./server";
import "reflect-metadata";


AppDataSource. initialize()
.then(() => {
  console.log ("DB connection successfull")
  server.listen(PORT, () => {
    console.log(`server listen on port ${PORT}`);
  })

})
.catch(err => console.log(err));


