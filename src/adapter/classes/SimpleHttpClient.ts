import { AxiosAdapter } from "./AxiosAdapter";
import { FetchAdapter } from "./FetchAdapter";

export class SimpleHttpClient {
  constructor(
    private httpClientFetch: FetchAdapter = new FetchAdapter(),
    private httpClientAxios: AxiosAdapter = new AxiosAdapter()
  ) {}

  public getUsersFetch(url: string) {
    return this.httpClientFetch.get(url);
  }

  public getUsersAxios(url: string) {
    return this.httpClientAxios.get(url);
  }
}
