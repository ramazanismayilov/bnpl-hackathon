export interface HeaderProps {
    activeSection: string;
    setActiveSection: (value: string) => void;
    isLoggedIn: boolean;
    userLevel: "Bronze" | "Silver" | "Gold";
    notifications: number;
    setIsModalOpen: (value: boolean) => void;
}

export interface NavLink {
    id: string;
    label: string;
}

export type LevelColorMap = Record<"Bronze" | "Silver" | "Gold", string>;