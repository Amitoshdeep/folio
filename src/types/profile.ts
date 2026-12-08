export type ProfileFields = {
  name: string;
  title: string;
  bio: string;
  avatar: string;
  resume: string;
  socials: {
    platform: string;
    url: string;
  }[];
};

export type ProfileActionState = {
  success?: boolean;
  message?: string;
  errors?: Partial<
    Record<keyof ProfileFields, string[]>
  >;
};
