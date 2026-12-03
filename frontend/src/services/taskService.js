import api from "./api";

export const getProjectTasks = async (
  projectId,
  filters = {}
) => {
  const response = await api.get(
    `/api/projects/${projectId}/tasks`,
    {
      params: filters,
    }
  );

  return response.data;
};

export const getTask = async (taskId) => {
  const response = await api.get(`/api/tasks/${taskId}`);
  return response.data;
};

export const createTask = async (projectId, taskData) => {
  const response = await api.post(
    `/api/projects/${projectId}/tasks`,
    taskData
  );

  return response.data;
};

export const updateTask = async (taskId, taskData) => {
  const response = await api.patch(
    `/api/tasks/${taskId}`,
    taskData
  );

  return response.data;
};

export const deleteTask = async (taskId) => {
  const response = await api.delete(`/api/tasks/${taskId}`);
  return response.data;
};

export const completeTask = async (taskId) => {
  const response = await api.post(
    `/api/tasks/${taskId}/complete`
  );

  return response.data;
};