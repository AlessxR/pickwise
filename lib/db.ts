import Dexie, { type Table } from "dexie";
import type {
    Alternative,
    Comparison,
    Criterion,
    Evaluation,
    Template,
} from "../types/comparison";

class PickwiseDatabase extends Dexie {
    comparisons!: Table<Comparison, string>;
    alternatives!: Table<Alternative, string>;
    criteria!: Table<Criterion, string>;
    evaluations!: Table<Evaluation, string>;
    templates!: Table<Template, string>;

    constructor() {
        super("pickwise");
        this.version(1).stores({
            comparisons: "id, status, updatedAt",
            alternatives: "id, comparisonId",
            criteria: "id, comparisonId",
            evaluations:
                "id, comparisonId, alternativeId, criterionId, &[alternativeId+criterionId]",
            templates: "id",
        });
    }
}

let database: PickwiseDatabase | undefined;

export function getDb() {
    if (typeof window === "undefined" || !window.indexedDB) {
        throw new Error("Pickwise requires browser access to IndexedDB.");
    }
    return (database ??= new PickwiseDatabase());
}

export async function createComparison(title: string): Promise<Comparison> {
    const db = getDb();
    const now = new Date().toISOString();
    const comparison: Comparison = {
        id: crypto.randomUUID(),
        title,
        status: "active",
        createdAt: now,
        updatedAt: now,
    };
    await db.comparisons.add(comparison);
    return comparison;
}

export async function deleteComparison(id: string) {
    const db = getDb();
    await db.transaction(
        "rw",
        [db.comparisons, db.alternatives, db.criteria, db.evaluations],
        async () => {
            await db.evaluations.where("comparisonId").equals(id).delete();
            await db.criteria.where("comparisonId").equals(id).delete();
            await db.alternatives.where("comparisonId").equals(id).delete();
            await db.comparisons.delete(id);
        },
    );
}

export async function getComparisonsList() {
    const db = getDb();
    return db.transaction("r", db.comparisons, db.alternatives, async () => {
        const comparisons = await db.comparisons
            .orderBy("updatedAt")
            .reverse()
            .toArray();
        return Promise.all(
            comparisons.map(async (comparison) => ({
                ...comparison,
                category: comparison.category?.trim() || "Без категории",
                options: await db.alternatives
                    .where("comparisonId")
                    .equals(comparison.id)
                    .count(),
            })),
        );
    });
}

export async function getDashboardData() {
    const db = getDb();
    const comparisons = await db.comparisons
        .orderBy("updatedAt")
        .reverse()
        .toArray();

    const active = comparisons.filter(
        (item) => item.status === "active",
    ).length;

    return {
        total: comparisons.length,
        active,
        archived: comparisons.length - active,
        templates: await db.templates.count(),
        recent: await Promise.all(
            comparisons.slice(0, 5).map(async (comparison) => {
                const [options, criteria] = await Promise.all([
                    db.alternatives
                        .where("comparisonId")
                        .equals(comparison.id)
                        .count(),
                    db.criteria
                        .where("comparisonId")
                        .equals(comparison.id)
                        .count(),
                ]);
                return { ...comparison, options, criteria };
            }),
        ),
    };
}
