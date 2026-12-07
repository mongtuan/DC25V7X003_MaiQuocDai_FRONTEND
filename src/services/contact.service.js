import createApiClient from "./api.service";
class ContactService {
  constructor() { this.api = createApiClient("/api/contacts"); }
  async getAll(searchText = "") { return (await this.api.get("/", { params: { name: searchText } })).data; }
  async create(data) { return (await this.api.post("/", data)).data; }
  async deleteAll() { return (await this.api.delete("/")).data; }
  async get(id) { return (await this.api.get(`/${id}`)).data; }
  async update(id, data) { return (await this.api.put(`/${id}`, data)).data; }
  async delete(id) { return (await this.api.delete(`/${id}`)).data; }
}
export default new ContactService();
