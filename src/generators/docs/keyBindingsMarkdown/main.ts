const colLeft = [
    "快捷键",
    "---",
    ...keyBindings.map(binding => binding.keySequence),
];

const colRight = [
    "操作",
    "---",
    ...keyBindings.map(binding => binding.description),
];

printCols("| ", colLeft, " | ", colRight, " |");
