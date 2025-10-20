// React Navigation Types
export type RootStackParamList = {
  HomeMain: undefined;
  StackDemo: undefined;
  TabDemo: undefined;
  TopTabDemo: undefined;
  DrawerDemo: undefined;
  NestedDemo: undefined;
};

export type StackDemoParamList = {
  StackList: undefined;
  StackDetails: { 
    itemId: string;
    title: string;
    description?: string;
    userId?: number;
  };
  StackModal: {
    message: string;
    timestamp: number;
  };
  StackAdvanced: {
    data: {
      name: string;
      email: string;
      preferences: string[];
    };
  };
};

export type TabDemoParamList = {
  Home: undefined;
  Search: { query?: string };
  Notifications: { unreadCount?: number };
  Profile: { userId?: string };
};

export type TopTabDemoParamList = {
  News: undefined;
  Sports: { category?: string };
  Tech: { filter?: 'latest' | 'trending' };
  Entertainment: undefined;
};

export type DrawerDemoParamList = {
  Dashboard: undefined;
  Settings: { section?: string };
  About: undefined;
  Help: { topic?: string };
};

export type NestedDemoParamList = {
  MainTabs: undefined;
  UserProfile: { userId: string };
  EditProfile: { userId: string; field?: string };
};
