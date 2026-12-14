export interface Comparison {
    id: string;
    title: string;
    category?: string;
    description?: string;
    status: "active" | "archived";
    createdAt: string;
    updatedAt: string;
}

export interface Alternative {
    id: string;
    comparisonId: string;
    name: string;
    order: number;
    description?: string;
    imageUrl?: string;
    sourceUrl?: string;
}

export interface CriterionBase {
    id: string;
    comparisonId: string;
    name: string;
    order: number;
    description?: string;
    weight: number;
}

export type CriterionSettings =
    | { type: "numeric"; direction: "higher" | "lower" }
    | { type: "rating"; min: number; max: number }
    | { type: "boolean" };

export type Criterion = CriterionBase & CriterionSettings;

export type TemplateCriterion = Omit<CriterionBase, "id" | "comparisonId"> &
    CriterionSettings;

export interface Evaluation {
    id: string;
    comparisonId: string;
    alternativeId: string;
    criterionId: string;
    value: number | boolean;
}

export interface Template {
    id: string;
    name: string;
    description?: string;
    criteria: TemplateCriterion[];
}
