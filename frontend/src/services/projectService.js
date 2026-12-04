import api from "./api";

export const getProjects = async () => {
  const response = await api.get("/api/projects");
  return response.data;
};

export const getProject = async (projectId) => {
  const response = await api.get(`/api/projects/${projectId}`);
  return response.data;
};

export const createProject = async (projectData) => {
  const response = await api.post("/api/projects", projectData);
  return response.data;
};

export const updateProject = async (projectId, projectData) => {
  const response = await api.patch(
    `/api/projects/${projectId}`,
    projectData
  );
  return response.data;
};

export const deleteProject = async (projectId) => {
  const response = await api.delete(`/api/projects/${projectId}`);
  return response.data;
};

export const addProjectMember = async (projectId, email) => {
  const response = await api.post(
    `/api/projects/${projectId}/members`,
    { email }
  );
  return response.data;
};

export const getProjectMembers = async (projectId) => {
  const response = await api.get(
    `/api/projects/${projectId}/members`
  );
  return response.data;
};

export const removeProjectMember = async (projectId, userId) => {
  await api.delete(
    `/api/projects/${projectId}/members/${userId}`
  );
};