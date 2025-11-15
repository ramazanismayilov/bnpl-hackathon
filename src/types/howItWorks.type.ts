export interface Detail {
    icon: React.ElementType;
    text: string;
}

export interface ColorClass {
    bg: string;
    text: string;
    gradient: string;
    hover: string;
}

export interface Step {
    number: number;
    title: string;
    description: string;
    icon: React.ElementType;
    color: keyof typeof colorClasses;
    details: Detail[];
}

export const colorClasses: Record<string, ColorClass> = {
    blue: { bg: "bg-blue-100", text: "text-blue-600", gradient: "from-blue-500 to-blue-600", hover: "hover:bg-blue-50" },
    purple: { bg: "bg-purple-100", text: "text-purple-600", gradient: "from-purple-500 to-purple-600", hover: "hover:bg-purple-50" },
    green: { bg: "bg-green-100", text: "text-green-600", gradient: "from-green-500 to-green-600", hover: "hover:bg-green-50" },
    orange: { bg: "bg-orange-100", text: "text-orange-600", gradient: "from-orange-500 to-orange-600", hover: "hover:bg-orange-50" },
};