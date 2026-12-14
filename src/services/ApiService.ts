import {injectable} from "inversify";

@injectable()
export class ApiService {
  //private baseUrl = "http://localhost:5193";
  private baseUrl = import.meta.env.VITE_API_BASE_URL;

  async get<T>(endpoint: string): Promise<T> {
    console.log("GET", `${this.baseUrl}${endpoint}`);
    let url = `${this.baseUrl}${endpoint}`;
    const response = await fetch(url,{
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  }

  async post<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
      credentials: "include",
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    if (response.headers.get("content-length") == "0")
    {
      return undefined as T;
    }
    return response.json();
  }

  async put<T>(endpoint: string, data: unknown): Promise<T | null> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
    if (response.status === 204) {
      return null;
    }
    return response.json();
  }

  async patch<T>(endpoint: string, data: unknown): Promise<T> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }

    return response.json();
  }

  async delete(endpoint: string): Promise<void> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error(`Request failed: ${response.status}`);
    }
  }

  async postImg(file: File): Promise<string | null> {
    const formData = new FormData();
    formData.append("file", file);
    const response = await fetch(`${this.baseUrl}/Image`, {
      method: "POST",
      headers: {
        ContentType: "multipart/form-data",
      },
      body: formData,
      credentials: "include"
    });
    console.log(response);
    const location = response.headers.get("location");
    console.log(location);
    return location;
  }
}