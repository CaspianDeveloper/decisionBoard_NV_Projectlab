// Faizləri Saxlamırıq, hər dəfə count-lardan hesablayırıq.
// Belə olanda faiz heç vaxt real data ilə uyğunsuz ola bilməz.
export function getStats(decision) {
    const total = decision.options.reduce((sum , o) => sum + o.count, 0);

    const options = decision.options.map((o) => ({
        ...o,
        percent: total === 0 ? 0 : Math.round((o.count / total) * 100), 
    }));

    const maxCount = Math.max(0, ...decision.options.map((o) => o.count));
    const winners = 
      maxCount === 0 ? [] : decision.options.filter((o) => o.count === maxCount);

    return { total , options, winners };
};


