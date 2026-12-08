import {inject, injectable} from "inversify";
import {ApiService} from "./ApiService.ts";


@injectable()
export class ImageService {
    constructor(
        @inject(ApiService)
        private readonly api: ApiService)
    {}

    async post(
        file: File
    ): Promise<string | null>
    {
        return await this.api.postImg(file);
    }
}