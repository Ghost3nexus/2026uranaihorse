export type FortuneResult = {
    rank: string;
    theme: string;
    general: string;
    work: string;
    mindset: string;
    advice: string;
};

export const calculateFortune = async (
    year: number,
    blood: string,
    gender: string
): Promise<FortuneResult> => {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 3000));

    // Simple mock logic based on inputs to make it feel somewhat dynamic
    // This is just a placeholder for MVP
    const yearNum = Number(year);
    let rank = "大吉";
    if (yearNum % 2 === 0) rank = "中吉";
    if (blood === "AB") rank = "超大吉";

    return {
        rank,
        theme: "飛躍の年！駆け抜けろ！",
        general: "何をやってもウマくいく最高の年。迷わず走り出しましょう。",
        work: "新しいプロジェクトのリーダーに抜擢されるかも。",
        mindset: `${blood}型らしいおおらかさが周囲を救います。`,
        advice: "直感を信じてGO！"
    };
};
