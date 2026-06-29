export type DatabaseConnectionState = "connected" | "disconnected";

export type DatabaseConnectionResult = {
  checkedAt: string;
  description: string;
  isConnected: boolean;
  state: DatabaseConnectionState;
  title: string;
};

export type RouterMode = "app" | "pages";

export type RouterLink = {
  href: string;
  label: string;
  sourcePath: string;
};

export type ResourceLink = {
  description: string;
  href: string;
  label: string;
};
