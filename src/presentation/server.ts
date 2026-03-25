import express, { Request, Response, Router } from 'express';
import path from 'path';
import { errorMiddleware } from './middlewares/error.middleware';
import { HttpError } from '../shared/errors/http-error';
interface Options {
  port: number;
  publicPath: string;
  routes: Router;
}
export class Server {
  private app = express();
  private port: number;
  private publicPath: string;
  private routes: Router;

  constructor (options: Options){
    const {port, publicPath, routes} = options;
    this.port = port;
    this.publicPath = publicPath;
    this.routes = routes;
  }

  async start() {
    //!Middlewares
    this.app.use(express.json());
    this.app.use(express.urlencoded({extended:true}));
    
    //!Public folder
    this.app.use(express.static(this.publicPath));
    
    //!Routes
    this.app.use(this.routes);
    
    this.app.use((req: Request, res: Response)=> {
      if(req.path.startsWith('/api')){
        //return res.status(404).json({ error: 'API route not found'});
        throw new HttpError(404, 'API route not found');
      }

      return res.status(404).sendFile('error404.html', {
        root: this.publicPath,
      });
    });

    //! for React router paths
    this.app.use((req: Request, res: Response)=>{
      const indexPath = path.join(__dirname, `../../${this.publicPath}/index.html`);
      res.sendFile(indexPath);
    });
    
    this.app.use(errorMiddleware); // Always at the end
    
    this.app.listen(this.port, () => {
      console.log(`Server is running on port: ${this.port}`);
    })
  }
}