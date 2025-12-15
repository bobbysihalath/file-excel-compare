const { normalize } = require('../utils/normalize.util');

exports.compare = (dataA, dataB, key, mode) => {
    const mapB = new Map();
    dataB.forEach(row => {
        mapB.set(normalize(row[key], mode), row);
    });

    const same = [];
    const diff = [];
    const onlyA = [];
    const onlyB = [];

    dataA.forEach(rowA => {
        const keyVal = normalize(rowA[key], mode);
        const rowB = mapB.get(keyVal);

        if (!rowB) {
            onlyA.push(rowA);
        } else {
            const changes = {};
            let isDiff = false;

            Object.keys(rowA).forEach(col => {
                if (
                    normalize(rowA[col], mode) !==
                    normalize(rowB[col], mode)
                ) {
                    isDiff = true;
                    changes[col] = { a: rowA[col], b: rowB[col] };
                }
            });

            isDiff
                ? diff.push({
                    key: rowA[key],
                    rowA,
                    rowB,
                    changes
                })

        : same.push(rowA);

            mapB.delete(keyVal);
        }
    });

    mapB.forEach(row => onlyB.push(row));

    return { same, diff, onlyA, onlyB };
};
