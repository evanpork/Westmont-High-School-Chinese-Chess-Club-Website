export const xiangqiPieces = [
  {
    id: "general",
    name: "General",
    character: "將",
    movement:
      "Moves one point orthogonally inside the palace. The two generals may not face each other on an open file.",
    strategy:
      "Keep the general protected while using palace pieces to control key defensive points.",
    paths: [
      [2, 1],
      [1, 2],
      [2, 3],
      [3, 2]
    ]
  },
  {
    id: "advisor",
    name: "Advisor",
    character: "士",
    movement: "Moves one point diagonally and must stay inside the palace.",
    strategy: "Advisors create a compact shield around the general.",
    paths: [
      [1, 1],
      [3, 1],
      [1, 3],
      [3, 3]
    ]
  },
  {
    id: "elephant",
    name: "Elephant",
    character: "相",
    movement:
      "Moves exactly two points diagonally, cannot cross the river, and is blocked if the midpoint is occupied.",
    strategy: "Elephants are strong defenders but cannot help on the far side of the board.",
    paths: [
      [0, 0],
      [4, 0],
      [0, 4],
      [4, 4]
    ]
  },
  {
    id: "horse",
    name: "Horse",
    character: "馬",
    movement:
      "Moves one point orthogonally then one point diagonally outward. It can be blocked by a piece on the first orthogonal point.",
    strategy: "Horses become powerful when their legs are not blocked.",
    paths: [
      [0, 1],
      [1, 0],
      [3, 0],
      [4, 1],
      [0, 3],
      [1, 4],
      [3, 4],
      [4, 3]
    ]
  },
  {
    id: "chariot",
    name: "Chariot",
    character: "車",
    movement: "Moves any number of clear points horizontally or vertically.",
    strategy: "Chariots are major attacking pieces. Open files and ranks make them dangerous.",
    paths: [
      [2, 0],
      [2, 1],
      [2, 3],
      [2, 4],
      [0, 2],
      [1, 2],
      [3, 2],
      [4, 2]
    ]
  },
  {
    id: "cannon",
    name: "Cannon",
    character: "炮",
    movement:
      "Moves like a chariot when not capturing. To capture, it jumps exactly one intervening piece.",
    strategy: "Cannons are tactical pieces that reward lining up screens and targets.",
    paths: [
      [2, 0],
      [2, 1],
      [2, 3],
      [2, 4],
      [0, 2],
      [4, 2]
    ]
  },
  {
    id: "soldier",
    name: "Soldier",
    character: "兵",
    movement:
      "Moves one point forward. After crossing the river, it may also move one point sideways. It never retreats.",
    strategy: "Advanced soldiers can restrict the opponent and support attacks.",
    paths: [
      [2, 1],
      [1, 2],
      [3, 2]
    ]
  }
];
