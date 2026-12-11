export interface GitHubUser {
    id: number;
    login: string;
    name: string | null;
    avatar_url: string;
    html_url: string;
    bio: string | null;
    location: string | null;
    email: string | null;
    followers: number;
    following: number;
    blog?: string | null;
    public_repos?: number;
    owned_private_repos?: number;
    total_private_repos?: number;
}

export interface GitHubUserSearchResponse {
    total_count: number;
    incomplete_results: boolean;
    items: GitHubUser[];
}
