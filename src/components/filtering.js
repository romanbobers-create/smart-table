import {createComparison, defaultRules} from "../lib/compare.js";

export function initFiltering(elements, indexes) {
    // @todo: #4.3
    const compare = createComparison(defaultRules);

    // @todo: #4.1
    Object.keys(indexes).forEach((elementName) => {
        elements[elementName].append(
            ...Object.values(indexes[elementName]).map(name => {
                const option = document.createElement('option');
                option.value = name;
                option.textContent = name;
                return option;
            })
        );
    });

    return (data, state, action) => {
        // @todo: #4.2
        if (action && action.name === 'clear') {
            const field = action.dataset.field;
            const input = action.closest('label').querySelector('input');
            input.value = '';
            state[field] = '';
        }

        // @todo: #4.5
        return data.filter(row => compare(row, state));
    }
}