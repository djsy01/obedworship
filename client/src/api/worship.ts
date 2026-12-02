import axios from "./axios";

export interface CreateWorshipDto {
  title: string;
  date: string;
  year: number;
  preacher: string;
  worship_team: string;
  guest?: string;
  description: string;
  poster_url?: string;
  comments?: string;
  entry_time?: string;
  start_time?: string;
  location?: string;
  location_link?: string;
  parking?: string;
  seating?: string;
  promo_video?: string;
  prelisten_video?: string;
  opening_songs?: string[];
  celebration_songs?: string[];
  excluded_songs?: string[];
  application_enabled?: boolean;
  max_capacity?: number;
  application_deadline?: string;
}

export interface Worship extends CreateWorshipDto {
  id: number;
  scripture_ref?: string | null;
  scripture_text?: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface UpdateWorshipDto extends Partial<CreateWorshipDto> {
  scripture?: string;
}

export const worshipApi = {
  getAll: () => axios.get<Worship[]>("/worship"),
  getByYear: (year: number) => axios.get<Worship[]>(`/worship?year=${year}`),
  getOne: (id: number) => axios.get<Worship>(`/worship/${id}`),
  create: (data: CreateWorshipDto) => axios.post<Worship>("/worship", data),
  update: (id: number, data: UpdateWorshipDto) => axios.patch<Worship>(`/worship/${id}`, data),
  delete: (id: number) => axios.delete(`/worship/${id}`),
};
