// 도형 탐험대 공통 문제 자료. 각 단계의 problems(블릭은 pieceSets) 길이가 문항 수입니다.
// 주제별 도구가 필요한 항목은 해당 주제를 열 때만 생성합니다.
const ShapeCatalog = (() => {
    const ALL_FIVE_BRICKS = ['green', 'blue', 'yellow', 'red', 'purple'];
    const data = {
        brick: [
            {
                title: '1단계',
                ruleBadge: '3조각 모두 사용',
                requiredCount: 3,
                pieceSets: [
                    ['green', 'blue', 'yellow'], ['yellow', 'blue', 'green'], ['green', 'blue', 'red'], ['green', 'yellow', 'purple'],
                    ['blue', 'yellow', 'red'], ['green', 'red', 'purple'], ['blue', 'red', 'purple'], ['yellow', 'red', 'purple'],
                    ['green', 'blue', 'purple'], ['green', 'red', 'yellow'], ['blue', 'yellow', 'purple'], ['red', 'blue', 'green']
                ]
            },
            {
                title: '2단계',
                ruleBadge: '4조각 모두 사용',
                requiredCount: 4,
                pieceSets: [
                    ['green', 'blue', 'yellow', 'red'], ['purple', 'yellow', 'green', 'blue'], ['green', 'red', 'purple', 'yellow'], ['blue', 'red', 'yellow', 'purple'],
                    ['green', 'blue', 'red', 'purple'], ['yellow', 'blue', 'red', 'green'], ['green', 'purple', 'blue', 'yellow'], ['purple', 'red', 'yellow', 'green'],
                    ['yellow', 'purple', 'blue', 'red'], ['green', 'red', 'blue', 'yellow'], ['purple', 'blue', 'red', 'green'], ['yellow', 'green', 'blue', 'purple']
                ]
            },
            {
                title: '3단계',
                ruleBadge: '5조각 모두 사용',
                requiredCount: 5,
                pieceSets: Array.from({ length: 12 }, () => ALL_FIVE_BRICKS)
            },
            {
                title: '4단계 (선택)',
                ruleBadge: '5개 중 4개 선택',
                requiredCount: 4,
                pieceSets: Array.from({ length: 12 }, () => ALL_FIVE_BRICKS)
            }
        ],
        sutile: [
            // [1단계] 한 방향 합 & 작은 판 기초 (1~12번)
            {
                title: '1단계', ruleBadge: '작은 판 · 기초 합',
                problems: [
                    () => (createPolyNumberProblem({
                        rows: 2, cols: 3, sumMode: 'row', allowFlip: false,
                        fixed: [[0, 0, 2], [2, 1, 1]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 1 }, { x: 2, y: 0, v: 3 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 2 }] }
                        ],
                        hint: "세로합은 신경 쓰지 않고 오른쪽의 [가로합]만 맞추면 됩니다! 윗줄은 2+1+3=6, 아랫줄은 2+2+1=5예요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 2, cols: 3, sumMode: 'row', allowFlip: false,
                        fixed: [[1, 0, 3], [1, 1, 2]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 1 }, { x: 0, y: 1, v: 4 }] },
                            { cells: [{ x: 2, y: 0, v: 2 }, { x: 2, y: 1, v: 1 }] }
                        ],
                        hint: "조각을 선택한 뒤 [90° 돌리기]를 눌러 세로로 세워서 양쪽 빈칸에 넣어보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 2, cols: 3, sumMode: 'row', allowFlip: false,
                        fixed: [[0, 1, 3]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 4 }] },
                            { cells: [{ x: 2, y: 0, v: 1 }] },
                            { cells: [{ x: 1, y: 1, v: 1 }, { x: 2, y: 1, v: 2 }] }
                        ],
                        hint: "윗줄 합이 7이 되려면 [2, 4] 조각과 [1] 조각을 나란히 놓아야 합니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'col', allowFlip: false,
                        fixed: [[0, 0, 2], [1, 2, 3], [2, 0, 1]],
                        solution: [
                            { cells: [{ x: 0, y: 1, v: 3 }, { x: 0, y: 2, v: 1 }] },
                            { cells: [{ x: 1, y: 0, v: 2 }, { x: 1, y: 1, v: 2 }] },
                            { cells: [{ x: 2, y: 1, v: 4 }, { x: 2, y: 2, v: 2 }] }
                        ],
                        hint: "이번에는 아래쪽에 표시된 [세로합]만 맞추면 됩니다! 세 조각 모두 세로로 세워 배치하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'col', allowFlip: false,
                        fixed: [[1, 1, 4], [0, 2, 2], [2, 0, 3]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 1 }, { x: 1, y: 0, v: 2 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }] },
                            { cells: [{ x: 2, y: 1, v: 1 }, { x: 2, y: 2, v: 2 }] },
                            { cells: [{ x: 1, y: 2, v: 1 }] }
                        ],
                        hint: "가운데 세로줄 목표 합이 7이므로, 위와 아래 빈칸에 2와 1이 들어가야 합니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'col', allowFlip: false,
                        fixed: [[0, 0, 3], [1, 1, 1], [2, 2, 4]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 2 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 1, v: 1 }] },
                            { cells: [{ x: 1, y: 2, v: 4 }] }
                        ],
                        hint: "세 번째 세로줄 합이 7이 되려면 위에서부터 2, 1, 4가 놓여야 합니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 3], [2, 0, 2], [1, 1, 4], [0, 2, 1]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }] },
                            { cells: [{ x: 2, y: 1, v: 1 }, { x: 2, y: 2, v: 3 }] },
                            { cells: [{ x: 1, y: 2, v: 2 }] }
                        ],
                        hint: "이제 가로합과 세로합을 함께 맞춥니다! 윗줄 3+□+2=6 이므로 빈칸엔 1이 들어갑니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[1, 1, 3], [0, 2, 2], [2, 0, 4]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 1 }, { x: 1, y: 0, v: 2 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }] },
                            { cells: [{ x: 2, y: 1, v: 1 }, { x: 2, y: 2, v: 2 }] },
                            { cells: [{ x: 1, y: 2, v: 4 }] }
                        ],
                        hint: "오른쪽 세로줄 합이 7이 되려면 4 아래에 [1, 2] 도미노를 세로로 세워 넣으세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 4], [2, 2, 4], [1, 1, 2]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 1 }, { x: 2, y: 0, v: 3 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 1, y: 2, v: 3 }] }
                        ],
                        hint: "윗줄 4+[1,3]=8, 왼쪽 줄 4+[2,1]=7이 되도록 도미노 두 개를 배치하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[1, 1, 4]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 3 }] },
                            { cells: [{ x: 2, y: 0, v: 1 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }, { x: 0, y: 2, v: 1 }] },
                            { cells: [{ x: 1, y: 2, v: 2 }, { x: 2, y: 2, v: 3 }] }
                        ],
                        hint: "가운데 4를 중심으로 테두리 네 곳에 도미노 4개를 빙 둘러 배치해 보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 3]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 1 }, { x: 2, y: 0, v: 4 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 3 }] },
                            { cells: [{ x: 1, y: 1, v: 4 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 1, v: 2 }, { x: 2, y: 2, v: 3 }] }
                        ],
                        hint: "윗줄 합 8을 만들기 위해 3 옆에 [1, 4]를 놓고, 나머지 세로는 세로 도미노 3개로 채웁니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[2, 2, 4]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 0, y: 1, v: 2 }] },
                            { cells: [{ x: 1, y: 0, v: 2 }, { x: 2, y: 0, v: 1 }] },
                            { cells: [{ x: 1, y: 1, v: 4 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 1 }] },
                            { cells: [{ x: 1, y: 2, v: 3 }] }
                        ],
                        hint: "맨 아랫줄은 [1], [3], 고정칸 4가 나란히 놓여 합이 8이 됩니다."
                    }))
                ]
            },

            // [2단계] 꺾인 조각(트로미노) 회전 입문 (13~24번)
            {
                title: '2단계', ruleBadge: '꺾인 조각 회전',
                problems: [
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[2, 0, 3], [2, 1, 2], [1, 2, 4], [2, 2, 1]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 4 }, { x: 0, y: 1, v: 1 }] },
                            { cells: [{ x: 1, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }] }
                        ],
                        hint: "왼쪽 위 귀퉁이 3칸 빈자리에 ㄱ자 조각을 끼워 넣고 남은 두 칸을 채워보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 4], [1, 0, 1], [0, 1, 2], [0, 2, 3]],
                        solution: [
                            { cells: [{ x: 2, y: 0, v: 2 }, { x: 1, y: 1, v: 3 }, { x: 2, y: 1, v: 4 }] },
                            { cells: [{ x: 1, y: 2, v: 2 }, { x: 2, y: 2, v: 1 }] }
                        ],
                        hint: "ㄱ자 조각을 [90° 돌리기]로 회전시켜 오른쪽 위 3칸 빈자리에 맞춰보세요!"
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 3], [2, 1, 4], [0, 2, 2]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 2 }, { x: 2, y: 0, v: 1 }, { x: 1, y: 1, v: 4 }] },
                            { cells: [{ x: 0, y: 1, v: 1 }, { x: 1, y: 2, v: 3 }, { x: 2, y: 2, v: 2 }] }
                        ],
                        hint: "두 개의 ㄱ자 트로미노를 회전해 위쪽과 아래쪽 빈칸에 각각 끼워 넣으세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [[1, 1, 4]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 2 }, { x: 0, y: 1, v: 1 }] },
                            { cells: [{ x: 2, y: 0, v: 1 }, { x: 2, y: 1, v: 3 }, { x: 2, y: 2, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }, { x: 1, y: 2, v: 3 }] }
                        ],
                        hint: "오른쪽 세로줄 3칸에는 일자(I) 트로미노를 세로로 세워 넣으세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 2 }, { x: 0, y: 1, v: 4 }] },
                            { cells: [{ x: 2, y: 0, v: 4 }, { x: 1, y: 1, v: 1 }, { x: 2, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 2, v: 1 }, { x: 1, y: 2, v: 3 }, { x: 2, y: 2, v: 2 }] }
                        ],
                        hint: "일자 조각 [1, 3, 2]는 맨 아래 가로줄에 놓고, 위쪽 6칸은 ㄱ자 두 개로 채웁니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 3, sumMode: 'both', allowFlip: false,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 0, y: 1, v: 3 }, { x: 0, y: 2, v: 4 }] },
                            { cells: [{ x: 1, y: 0, v: 4 }, { x: 2, y: 0, v: 1 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 1, y: 1, v: 2 }, { x: 1, y: 2, v: 1 }, { x: 2, y: 2, v: 3 }] }
                        ],
                        hint: "왼쪽 세로줄 3칸을 일자 트로미노로 먼저 채우면 나머지 두 ㄱ자 조각의 자리가 보입니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 2], [3, 1, 3], [0, 2, 4]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 1 }, { x: 3, y: 0, v: 2 }] },
                            { cells: [{ x: 0, y: 1, v: 1 }, { x: 1, y: 1, v: 4 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 1, y: 2, v: 2 }, { x: 2, y: 2, v: 3 }, { x: 3, y: 2, v: 1 }] }
                        ],
                        hint: "고정된 세 칸을 피해 가로 일자(I) 트로미노 3개를 각 줄에 알맞게 배치하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: false,
                        fixed: [[3, 0, 4], [0, 1, 3], [3, 2, 2]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 3 }, { x: 1, y: 1, v: 4 }] },
                            { cells: [{ x: 2, y: 0, v: 1 }, { x: 2, y: 1, v: 2 }, { x: 3, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 2, v: 3 }, { x: 1, y: 2, v: 1 }, { x: 2, y: 2, v: 4 }] }
                        ],
                        hint: "고정 칸들을 피해 ㄱ자 트로미노 2개와 일자 트로미노 1개를 회전해 채워보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 3], [2, 1, 4], [3, 2, 1]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 2 }, { x: 2, y: 0, v: 1 }, { x: 1, y: 1, v: 3 }] },
                            { cells: [{ x: 3, y: 0, v: 4 }, { x: 3, y: 1, v: 2 }, { x: 2, y: 2, v: 3 }] },
                            { cells: [{ x: 0, y: 1, v: 1 }, { x: 0, y: 2, v: 4 }, { x: 1, y: 2, v: 2 }] }
                        ],
                        hint: "왼쪽 아래 모서리 빈칸에는 ㄱ자 조각을 회전해 끼워 넣으세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: false,
                        fixed: [[1, 1, 4], [2, 1, 3]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 3 }, { x: 0, y: 1, v: 1 }] },
                            { cells: [{ x: 2, y: 0, v: 4 }, { x: 3, y: 0, v: 1 }, { x: 3, y: 1, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 3 }, { x: 1, y: 2, v: 2 }] },
                            { cells: [{ x: 2, y: 2, v: 1 }, { x: 3, y: 2, v: 4 }] }
                        ],
                        hint: "위쪽 두 귀퉁이는 ㄱ자 트로미노 2개로, 맨 아랫줄은 도미노 2개로 채워집니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: false,
                        fixed: [[0, 0, 4], [3, 2, 4]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 2 }, { x: 2, y: 0, v: 3 }, { x: 3, y: 0, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 1 }, { x: 0, y: 2, v: 3 }, { x: 1, y: 2, v: 2 }] },
                            { cells: [{ x: 1, y: 1, v: 3 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 3, y: 1, v: 4 }] },
                            { cells: [{ x: 2, y: 2, v: 1 }] }
                        ],
                        hint: "윗줄 4 옆에는 일자(I) 트로미노가 가로로 놓여 윗줄 합 10을 만듭니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: false,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 4 }, { x: 0, y: 1, v: 2 }] },
                            { cells: [{ x: 2, y: 0, v: 1 }, { x: 3, y: 0, v: 3 }, { x: 3, y: 1, v: 2 }] },
                            { cells: [{ x: 1, y: 1, v: 3 }, { x: 0, y: 2, v: 4 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 1, v: 4 }, { x: 2, y: 2, v: 2 }, { x: 3, y: 2, v: 3 }] }
                        ],
                        hint: "네 귀퉁이에 ㄱ자 트로미노 4개를 회전시켜 바람개비처럼 빈틈없이 맞춰보세요!"
                    }))
                ]
            },

            // [3단계] 뒤집기 · 보너스 칸 · 테트로미노 기초 (25~36번)
            {
                title: '3단계', ruleBadge: '뒤집기 · 보너스 · 4칸',
                problems: [
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[0, 0, 3], [3, 2, 3]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 5 }, { x: 2, y: 0, v: 1 }, { x: 1, y: 1, v: 2 }] },
                            { cells: [{ x: 3, y: 0, v: 2 }, { x: 2, y: 1, v: 4 }, { x: 3, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 1, v: 4 }, { x: 0, y: 2, v: 1 }, { x: 1, y: 2, v: 3 }, { x: 2, y: 2, v: 2 }] }
                        ],
                        hint: "3단계부터 [좌우 뒤집기]와 [상하 뒤집기]가 열립니다! 조각을 뒤집어 숫자의 위치를 맞춰보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[1, 1, 5]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 4 }, { x: 1, y: 0, v: 2 }, { x: 0, y: 1, v: 3 }] },
                            { cells: [{ x: 2, y: 0, v: 3 }, { x: 3, y: 0, v: 1 }, { x: 3, y: 1, v: 4 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }, { x: 1, y: 2, v: 3 }, { x: 2, y: 2, v: 4 }, { x: 3, y: 2, v: 1 }] }
                        ],
                        hint: "맨 아래 가로줄에는 4칸짜리 일자(I) 테트로미노가 놓입니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 5 }, { x: 2, y: 0, v: 1 }, { x: 1, y: 1, v: 3 }] },
                            { cells: [{ x: 3, y: 0, v: 4 }, { x: 3, y: 1, v: 2 }, { x: 3, y: 2, v: 3 }, { x: 2, y: 2, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }, { x: 0, y: 2, v: 4 }, { x: 1, y: 2, v: 2 }, { x: 2, y: 1, v: 1 }] }
                        ],
                        hint: "T자, L자, Z자 4칸 조각 3개를 회전하고 뒤집어 3×4 판을 가득 채워보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[0, 0, 3], [3, 0, 2], [0, 3, 4], [3, 3, 1]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 4 }, { x: 2, y: 0, v: 2 }, { x: 1, y: 1, v: 1 }, { x: 2, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 3 }, { x: 1, y: 2, v: 5 }, { x: 1, y: 3, v: 1 }] },
                            { cells: [{ x: 3, y: 1, v: 4 }, { x: 2, y: 2, v: 2 }, { x: 3, y: 2, v: 1 }, { x: 2, y: 3, v: 3 }] }
                        ],
                        hint: "네 모서리 고정 칸을 피하면 위쪽 중앙에 2×2 정사각형(O) 조각 자리가 보입니다!"
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[1, 1, 4], [2, 1, 2], [1, 2, 3], [2, 2, 5]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 4 }, { x: 3, y: 0, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }, { x: 0, y: 2, v: 2 }, { x: 0, y: 3, v: 4 }, { x: 1, y: 3, v: 1 }] },
                            { cells: [{ x: 3, y: 1, v: 1 }, { x: 3, y: 2, v: 4 }, { x: 3, y: 3, v: 2 }, { x: 2, y: 3, v: 3 }] }
                        ],
                        hint: "정중앙 2×2가 고정되어 있습니다! 맨 윗줄에는 4칸 일자(I) 조각을 가로로 놓으세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 4 }, { x: 1, y: 0, v: 2 }, { x: 2, y: 0, v: 3 }, { x: 1, y: 1, v: 1 }] },
                            { cells: [{ x: 3, y: 0, v: 3 }, { x: 3, y: 1, v: 4 }, { x: 3, y: 2, v: 2 }, { x: 2, y: 1, v: 5 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 3 }, { x: 0, y: 3, v: 4 }, { x: 1, y: 3, v: 1 }] },
                            { cells: [{ x: 1, y: 2, v: 4 }, { x: 2, y: 2, v: 1 }, { x: 2, y: 3, v: 3 }, { x: 3, y: 3, v: 2 }] }
                        ],
                        hint: "위쪽 T자 조각과 오른쪽 T자 조각을 서로 맞물리게 끼운 뒤 아래쪽 빈칸을 채워보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 3, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[0, 0, 2]],
                        bonus: [[1, 1], [2, 1]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 4 }, { x: 3, y: 0, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }, { x: 1, y: 1, v: 5 }, { x: 0, y: 2, v: 2 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 1, v: 4 }, { x: 3, y: 1, v: 2 }, { x: 2, y: 2, v: 3 }, { x: 3, y: 2, v: 5 }] }
                        ],
                        hint: "★ 노란 별표 칸에 놓인 숫자는 2배로 계산됩니다! 중앙 별표 칸에 5와 4가 오도록 배치하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[0, 0, 3], [3, 3, 3]],
                        bonus: [[1, 1], [2, 2]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 2 }, { x: 2, y: 0, v: 4 }, { x: 3, y: 0, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 4 }, { x: 1, y: 1, v: 5 }, { x: 2, y: 1, v: 2 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 3, y: 1, v: 3 }, { x: 2, y: 2, v: 4 }, { x: 3, y: 2, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }, { x: 0, y: 3, v: 4 }, { x: 1, y: 3, v: 3 }, { x: 2, y: 3, v: 1 }] }
                        ],
                        hint: "중앙 두 별표(×2) 칸에 각각 5와 4가 들어가야 목표 합이 맞습니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        bonus: [[0, 0], [3, 3]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 5 }, { x: 1, y: 0, v: 2 }, { x: 0, y: 1, v: 3 }, { x: 1, y: 1, v: 1 }] },
                            { cells: [{ x: 2, y: 0, v: 3 }, { x: 3, y: 0, v: 4 }, { x: 2, y: 1, v: 2 }, { x: 3, y: 1, v: 1 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }, { x: 1, y: 2, v: 4 }, { x: 0, y: 3, v: 3 }, { x: 1, y: 3, v: 1 }] },
                            { cells: [{ x: 2, y: 2, v: 1 }, { x: 3, y: 2, v: 3 }, { x: 2, y: 3, v: 2 }, { x: 3, y: 3, v: 5 }] }
                        ],
                        hint: "2×2 정사각형 조각 4개 중 숫자 5가 적힌 두 조각을 왼쪽 위와 오른쪽 아래 별표 칸에 놓으세요!"
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 4 }, { x: 2, y: 0, v: 1 }, { x: 3, y: 0, v: 2 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 3 }, { x: 0, y: 2, v: 4 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 1, v: 4 }, { x: 3, y: 1, v: 2 }, { x: 2, y: 2, v: 1 }, { x: 3, y: 2, v: 3 }] },
                            { cells: [{ x: 0, y: 3, v: 1 }, { x: 1, y: 3, v: 2 }, { x: 2, y: 3, v: 5 }, { x: 3, y: 3, v: 3 }] }
                        ],
                        decoy: [
                            [{ x: 0, y: 0, v: 6 }, { x: 1, y: 0, v: 5 }, { x: 2, y: 0, v: 6 }, { x: 1, y: 1, v: 5 }]
                        ],
                        hint: "5조각 중 1개는 함정입니다! 숫자가 너무 큰 T자 조각을 빼고 나머지 4조각으로 채우세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 4 }, { x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 3 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 5 }, { x: 1, y: 1, v: 1 }, { x: 2, y: 1, v: 2 }] },
                            { cells: [{ x: 3, y: 0, v: 2 }, { x: 3, y: 1, v: 4 }, { x: 3, y: 2, v: 1 }, { x: 2, y: 2, v: 3 }] },
                            { cells: [{ x: 0, y: 3, v: 2 }, { x: 1, y: 3, v: 4 }, { x: 2, y: 3, v: 3 }, { x: 3, y: 3, v: 5 }] }
                        ],
                        decoy: [
                            [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 2 }, { x: 1, y: 1, v: 2 }, { x: 2, y: 1, v: 2 }]
                        ],
                        hint: "Z자 조각을 쓰면 귀퉁이에 1칸짜리 빈틈이 생깁니다. Z자 조각을 제외하고 채워보세요!"
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        bonus: [[1, 1], [2, 2]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 2 }, { x: 1, y: 0, v: 4 }, { x: 2, y: 0, v: 3 }, { x: 1, y: 1, v: 5 }] },
                            { cells: [{ x: 3, y: 0, v: 3 }, { x: 3, y: 1, v: 2 }, { x: 3, y: 2, v: 4 }, { x: 2, y: 1, v: 1 }] },
                            { cells: [{ x: 0, y: 1, v: 3 }, { x: 0, y: 2, v: 2 }, { x: 0, y: 3, v: 4 }, { x: 1, y: 2, v: 1 }] },
                            { cells: [{ x: 2, y: 2, v: 5 }, { x: 1, y: 3, v: 3 }, { x: 2, y: 3, v: 2 }, { x: 3, y: 3, v: 4 }] }
                        ],
                        decoy: [
                            [{ x: 0, y: 0, v: 4 }, { x: 1, y: 0, v: 4 }, { x: 0, y: 1, v: 4 }, { x: 1, y: 1, v: 4 }]
                        ],
                        hint: "T자 조각 4개가 바람개비처럼 맞물리며 중앙 별표(×2) 칸에 숫자 5 두 개가 들어갑니다!"
                    }))
                ]
            },

            // [4단계] 빈칸(0) 허용 추리 & 5×5 마스터 (37~48번)
            {
                title: '4단계', ruleBadge: '빈칸(0) 허용 추리',
                problems: [
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 4 }, { x: 1, y: 0, v: 3 }, { x: 0, y: 1, v: 2 }] },
                            { cells: [{ x: 2, y: 1, v: 5 }, { x: 3, y: 1, v: 2 }, { x: 3, y: 2, v: 4 }] },
                            { cells: [{ x: 1, y: 2, v: 3 }, { x: 1, y: 3, v: 4 }, { x: 2, y: 3, v: 5 }] }
                        ],
                        hint: "4단계부터는 판을 꽉 채우지 않고 빈칸이 남습니다! 주어진 3조각을 모두 배치해 가로·세로 합만 맞추세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 5 }, { x: 2, y: 0, v: 2 }, { x: 1, y: 1, v: 4 }] },
                            { cells: [{ x: 3, y: 1, v: 3 }, { x: 3, y: 2, v: 5 }, { x: 2, y: 2, v: 2 }, { x: 2, y: 3, v: 4 }] },
                            { cells: [{ x: 0, y: 2, v: 4 }, { x: 0, y: 3, v: 3 }, { x: 1, y: 3, v: 5 }] }
                        ],
                        hint: "맨 윗줄 합 10(3+5+2)을 단서로 T자 조각의 가로 머리를 윗줄에 먼저 놓아보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 4, sumMode: 'both', allowFlip: true,
                        fixed: [[0, 3, 4], [3, 0, 4]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 5 }, { x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 4 }] },
                            { cells: [{ x: 2, y: 2, v: 4 }, { x: 3, y: 2, v: 2 }, { x: 2, y: 3, v: 5 }, { x: 3, y: 3, v: 3 }] }
                        ],
                        hint: "2×2 정사각형 조각 두 개를 왼쪽 위와 오른쪽 아래에 대칭으로 배치해 보세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 5 }, { x: 1, y: 0, v: 2 }, { x: 0, y: 1, v: 3 }, { x: 1, y: 1, v: 4 }] },
                            { cells: [{ x: 3, y: 0, v: 4 }, { x: 4, y: 0, v: 3 }, { x: 4, y: 1, v: 5 }] },
                            { cells: [{ x: 2, y: 1, v: 2 }, { x: 2, y: 2, v: 4 }, { x: 1, y: 2, v: 3 }, { x: 1, y: 3, v: 5 }] },
                            { cells: [{ x: 3, y: 2, v: 1 }, { x: 3, y: 3, v: 4 }, { x: 4, y: 3, v: 2 }] }
                        ],
                        hint: "세 번째 세로줄은 Z자 조각이 지나가며 합이 6(2+4)이 됩니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [[2, 0, 3]],
                        bonus: [[1, 1], [3, 2]],
                        solution: [
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 5 }, { x: 2, y: 1, v: 3 }, { x: 1, y: 2, v: 4 }] },
                            { cells: [{ x: 3, y: 1, v: 4 }, { x: 3, y: 2, v: 5 }, { x: 4, y: 2, v: 2 }, { x: 3, y: 3, v: 3 }] },
                            { cells: [{ x: 0, y: 3, v: 4 }, { x: 1, y: 3, v: 2 }, { x: 2, y: 3, v: 5 }] }
                        ],
                        hint: "두 개의 T자 조각 중심(5)이 각각 노란 별표(×2) 칸에 올라가도록 배치하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 4, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 4 }, { x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 5 }] },
                            { cells: [{ x: 3, y: 1, v: 4 }, { x: 4, y: 1, v: 5 }, { x: 3, y: 2, v: 3 }, { x: 4, y: 2, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }, { x: 1, y: 2, v: 4 }, { x: 1, y: 3, v: 5 }, { x: 2, y: 3, v: 3 }] }
                        ],
                        decoy: [
                            [{ x: 0, y: 0, v: 6 }, { x: 1, y: 0, v: 6 }, { x: 0, y: 1, v: 6 }]
                        ],
                        hint: "4조각 중 3조각만 사용합니다! 6이 세 개나 적힌 함정 조각은 제외하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 5, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [[2, 2, 5]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 4 }, { x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 2 }, { x: 1, y: 1, v: 5 }] },
                            { cells: [{ x: 3, y: 1, v: 4 }, { x: 4, y: 1, v: 2 }, { x: 4, y: 2, v: 3 }, { x: 4, y: 3, v: 5 }] },
                            { cells: [{ x: 0, y: 2, v: 3 }, { x: 0, y: 3, v: 4 }, { x: 1, y: 3, v: 2 }, { x: 1, y: 4, v: 5 }] },
                            { cells: [{ x: 2, y: 4, v: 4 }, { x: 3, y: 4, v: 3 }, { x: 4, y: 4, v: 2 }] }
                        ],
                        hint: "정중앙의 고정된 5 주위를 네 조각이 둥글게 감싸고 가운데 빈칸들이 남습니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 5, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [[0, 4, 4], [4, 0, 4]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 5 }, { x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 4 }] },
                            { cells: [{ x: 2, y: 1, v: 3 }, { x: 2, y: 2, v: 5 }, { x: 3, y: 2, v: 2 }, { x: 2, y: 3, v: 4 }] },
                            { cells: [{ x: 3, y: 3, v: 5 }, { x: 4, y: 3, v: 3 }, { x: 3, y: 4, v: 2 }, { x: 4, y: 4, v: 4 }] }
                        ],
                        hint: "왼쪽 위와 오른쪽 아래의 2×2 정사각형 조각 두 개가 대각선 대칭으로 배치됩니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 5, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        bonus: [[1, 1], [3, 3]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 3 }, { x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 5 }, { x: 2, y: 1, v: 1 }] },
                            { cells: [{ x: 3, y: 0, v: 4 }, { x: 4, y: 0, v: 2 }, { x: 4, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 3, v: 4 }, { x: 1, y: 3, v: 3 }, { x: 0, y: 4, v: 2 }, { x: 1, y: 4, v: 5 }] },
                            { cells: [{ x: 3, y: 2, v: 2 }, { x: 2, y: 3, v: 3 }, { x: 3, y: 3, v: 4 }, { x: 3, y: 4, v: 1 }] }
                        ],
                        hint: "별표(×2) 칸 두 곳에 각각 T자 조각의 중심 숫자(5와 4)가 정확히 올라가야 합니다."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 5, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        bonus: [[2, 0], [0, 2], [4, 2]],
                        solution: [
                            { cells: [{ x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 5 }, { x: 3, y: 0, v: 2 }, { x: 2, y: 1, v: 4 }] },
                            { cells: [{ x: 0, y: 1, v: 2 }, { x: 0, y: 2, v: 5 }, { x: 1, y: 2, v: 3 }, { x: 0, y: 3, v: 4 }] },
                            { cells: [{ x: 4, y: 1, v: 4 }, { x: 3, y: 2, v: 2 }, { x: 4, y: 2, v: 5 }, { x: 4, y: 3, v: 3 }] },
                            { cells: [{ x: 1, y: 4, v: 4 }, { x: 2, y: 4, v: 3 }, { x: 3, y: 4, v: 5 }] }
                        ],
                        hint: "위·왼쪽·오른쪽 변의 별표(×2) 칸에 각각 T자 조각의 꼭짓점(5)이 닿도록 배치하세요."
                    })),
                    () => (createPolyNumberProblem({
                        rows: 5, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 5 }, { x: 1, y: 0, v: 3 }, { x: 2, y: 0, v: 4 }] },
                            { cells: [{ x: 3, y: 1, v: 4 }, { x: 4, y: 1, v: 5 }, { x: 3, y: 2, v: 3 }, { x: 4, y: 2, v: 2 }] },
                            { cells: [{ x: 0, y: 2, v: 2 }, { x: 1, y: 2, v: 4 }, { x: 1, y: 3, v: 5 }, { x: 2, y: 3, v: 3 }] },
                            { cells: [{ x: 2, y: 4, v: 4 }, { x: 3, y: 4, v: 2 }, { x: 4, y: 4, v: 5 }] }
                        ],
                        decoy: [
                            [{ x: 0, y: 0, v: 6 }, { x: 1, y: 0, v: 6 }, { x: 0, y: 1, v: 6 }]
                        ],
                        hint: "5조각 중 4조각만 사용합니다. 6이 세 개나 적힌 함정 조각은 제외하세요!"
                    })),
                    () => (createPolyNumberProblem({
                        rows: 5, cols: 5, sumMode: 'both', allowFlip: true,
                        fixed: [[2, 2, 5]],
                        bonus: [[1, 1], [3, 3]],
                        solution: [
                            { cells: [{ x: 0, y: 0, v: 3 }, { x: 1, y: 0, v: 4 }, { x: 0, y: 1, v: 2 }, { x: 1, y: 1, v: 5 }] },
                            { cells: [{ x: 3, y: 0, v: 4 }, { x: 4, y: 0, v: 2 }, { x: 4, y: 1, v: 3 }] },
                            { cells: [{ x: 0, y: 3, v: 3 }, { x: 0, y: 4, v: 4 }, { x: 1, y: 4, v: 2 }] },
                            { cells: [{ x: 3, y: 3, v: 5 }, { x: 4, y: 3, v: 2 }, { x: 3, y: 4, v: 3 }, { x: 4, y: 4, v: 4 }] }
                        ],
                        decoy: [
                            [{ x: 0, y: 0, v: 6 }, { x: 1, y: 0, v: 5 }, { x: 0, y: 1, v: 6 }]
                        ],
                        hint: "최종 마스터 챌린지! 5조각 중 4조각을 골라 두 별표(×2) 칸에 숫자 5를 배치하세요."
                    }))
                ]
            }
        ],
        tetromino: [
            { title: '1단계', ruleBadge: '3조각 모두 사용', problems: [
                () => ({ pieces: ['I', 'O', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[2,1]], ax: 2, ay: 1 }]) }),
                () => ({ pieces: ['T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 1, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 2, ay: 2 }]) }),
                () => ({ pieces: ['O', 'T', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 0 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 2 }]) }),
                () => ({ pieces: ['I', 'T', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[0,1],[1,1],[0,2]], ax: 1, ay: 0 }, { pieceId: 'Z', cells: [[1,0],[0,1],[1,1],[0,2]], ax: 2, ay: 1 }]) }),
                () => ({ pieces: ['O', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 0, ay: 2 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 2, ay: 0 }]) }),
                () => ({ pieces: ['I', 'L', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 2 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[2,0],[0,1],[1,1],[2,1]], ax: 1, ay: 0 }]) }),
                () => ({ pieces: ['T', 'T', 'O'], target: buildTetroGridFromPlacements([{ pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 1, ay: 2 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 3, ay: 0 }]) }),
                () => ({ pieces: ['I', 'O', 'T'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 1 }]) }),
                () => ({ pieces: ['L', 'Z', 'T'], target: buildTetroGridFromPlacements([{ pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 0 }, { pieceId: 'Z', cells: [[1,0],[2,0],[0,1],[1,1]], ax: 2, ay: 0 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 0, ay: 1 }]) }),
                () => ({ pieces: ['I', 'Z', 'O'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 1, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 1, ay: 2 }]) }),
                () => ({ pieces: ['T', 'L', 'O'], target: buildTetroGridFromPlacements([{ pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 2 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 2, ay: 1 }]) }),
                () => ({ pieces: ['I', 'T', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 0, ay: 1 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 1, ay: 1 }]) })
            ]},
            { title: '2단계', ruleBadge: '4조각 모두 사용', problems: [
                () => ({ pieces: ['I', 'O', 'T', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 1 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 3 }]) }),
                () => ({ pieces: ['O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 0 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 0, ay: 2 }, { pieceId: 'Z', cells: [[1,0],[2,0],[0,1],[1,1]], ax: 1, ay: 2 }]) }),
                () => ({ pieces: ['I', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 1, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 1, ay: 2 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 3, ay: 2 }]) }),
                () => ({ pieces: ['I', 'O', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 2, ay: 1 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[2,1]], ax: 0, ay: 3 }]) }),
                () => ({ pieces: ['O', 'T', 'T', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 2, ay: 0 }, { pieceId: 'T', cells: [[0,0],[0,1],[1,1],[0,2]], ax: 0, ay: 2 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 1, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 0 }, { pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 5, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 0, ay: 2 }]) }),
                () => ({ pieces: ['T', 'L', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 1, ay: 1 }, { pieceId: 'T', cells: [[0,0],[0,1],[1,1],[0,2]], ax: 0, ay: 2 }, { pieceId: 'L', cells: [[2,0],[0,1],[1,1],[2,1]], ax: 1, ay: 3 }]) }),
                () => ({ pieces: ['I', 'L', 'L', 'O'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 1, ay: 1 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 0, ay: 1 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 2, ay: 1 }]) }),
                () => ({ pieces: ['O', 'T', 'Z', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 1, ay: 0 }, { pieceId: 'Z', cells: [[1,0],[2,0],[0,1],[1,1]], ax: 0, ay: 2 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 2, ay: 3 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 0, ay: 4 }]) }),
                () => ({ pieces: ['I', 'T', 'T', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 0, ay: 1 }, { pieceId: 'T', cells: [[0,0],[0,1],[1,1],[0,2]], ax: 0, ay: 2 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 2, ay: 1 }]) }),
                () => ({ pieces: ['O', 'O', 'T', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 2, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 0, ay: 2 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 2, ay: 2 }]) }),
                () => ({ pieces: ['I', 'O', 'L', 'L'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 1, ay: 0 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 1, ay: 2 }, { pieceId: 'L', cells: [[2,0],[0,1],[1,1],[2,1]], ax: 2, ay: 2 }]) })
            ]},
            { title: '3단계', ruleBadge: '5개 중 4개 선택', requiredCount: 4, problems: [
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 1 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 0 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 0, ay: 2 }, { pieceId: 'Z', cells: [[1,0],[2,0],[0,1],[1,1]], ax: 1, ay: 2 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 1, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 1, ay: 2 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 3, ay: 2 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 2, ay: 1 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[2,1]], ax: 0, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 2, ay: 0 }, { pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 5, ay: 0 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 0, ay: 2 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 1 }, { pieceId: 'Z', cells: [[1,0],[2,0],[0,1],[1,1]], ax: 2, ay: 1 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 0, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 2, ay: 0 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 0, ay: 2 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 2, ay: 4 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 1, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 2, ay: 1 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 1, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 2, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 2 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 2, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[1,0],[2,0],[3,0]], ax: 0, ay: 0 }, { pieceId: 'T', cells: [[0,0],[1,0],[2,0],[1,1]], ax: 0, ay: 1 }, { pieceId: 'L', cells: [[1,0],[1,1],[0,2],[1,2]], ax: 2, ay: 1 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 0, ay: 3 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'L', cells: [[0,0],[0,1],[0,2],[1,2]], ax: 0, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 1, ay: 0 }, { pieceId: 'T', cells: [[1,0],[0,1],[1,1],[2,1]], ax: 1, ay: 2 }, { pieceId: 'Z', cells: [[0,0],[1,0],[1,1],[2,1]], ax: 1, ay: 4 }]) }),
                () => ({ pieces: ['I', 'O', 'T', 'L', 'Z'], target: buildTetroGridFromPlacements([{ pieceId: 'I', cells: [[0,0],[0,1],[0,2],[0,3]], ax: 3, ay: 0 }, { pieceId: 'O', cells: [[0,0],[1,0],[0,1],[1,1]], ax: 0, ay: 0 }, { pieceId: 'L', cells: [[0,0],[1,0],[2,0],[0,1]], ax: 0, ay: 2 }, { pieceId: 'Z', cells: [[1,0],[2,0],[0,1],[1,1]], ax: 0, ay: 3 }]) })
            ]},
            { title: '4단계', ruleBadge: '같은 조각 조합', problems: [
                () => ({ mission: 'I 조각 4개와 Z 조각 4개를 모두 조합해 32칸 복합 도형을 완성하세요.', pieces: ['I', 'I', 'I', 'I', 'Z', 'Z', 'Z', 'Z'], initialCells: [[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[1,0],[2,0],[0,1],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[1,0],[2,0],[0,1],[1,1]],[[1,0],[2,0],[0,1],[1,1]]], target: [[0,0],[6,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[0,5],[6,5]] }),
                () => ({ mission: 'T 조각 4개와 L 조각 4개를 모두 조합해 32칸 복합 도형을 완성하세요.', pieces: ['T', 'T', 'T', 'T', 'L', 'L', 'L', 'L'], initialCells: [[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]]], target: [[4,0],[5,0],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[2,4],[3,4],[4,4],[5,4],[6,4],[7,4],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[2,6],[3,6],[2,7],[3,7]] }),
                () => ({ mission: 'L 조각 4개와 Z 조각 4개를 모두 조합해 32칸 대칭 도형을 완성하세요.', pieces: ['L', 'L', 'L', 'L', 'Z', 'Z', 'Z', 'Z'], initialCells: [[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]]], target: [[2,0],[3,0],[4,0],[5,0],[0,1],[1,1],[2,1],[4,1],[5,1],[0,2],[1,2],[2,2],[4,2],[5,2],[6,2],[0,3],[6,3],[0,4],[1,4],[2,4],[4,4],[5,4],[6,4],[1,5],[2,5],[4,5],[5,5],[6,5],[1,6],[2,6],[3,6],[4,6]] }),
                () => ({ mission: 'T 조각 4개와 Z 조각 4개를 모두 조합해 32칸 팔각형 모양을 완성하세요.', pieces: ['T', 'T', 'T', 'T', 'Z', 'Z', 'Z', 'Z'], initialCells: [[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]]], target: [[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[1,5],[2,5],[3,5],[4,5]] }),
                () => ({ mission: 'T 조각 4개와 L 조각 4개를 모두 조합해 32칸 팔각형 모양을 완성하세요.', pieces: ['T', 'T', 'T', 'T', 'L', 'L', 'L', 'L'], initialCells: [[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]]], target: [[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[1,5],[2,5],[3,5],[4,5]] }),
                () => ({ mission: 'O 조각 4개와 Z 조각 4개를 모두 조합해 32칸 복합 도형을 완성하세요.', pieces: ['O', 'O', 'O', 'O', 'Z', 'Z', 'Z', 'Z'], target: [[3,0],[4,0],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[1,5],[2,5],[3,5],[4,5],[5,5],[3,6]] }),
                () => ({ mission: 'I 조각 4개와 T 조각 4개를 모두 조합해 32칸 대칭 도형을 완성하세요.', pieces: ['I', 'I', 'I', 'I', 'T', 'T', 'T', 'T'], initialCells: [[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]]], target: [[1,0],[6,0],[0,1],[1,1],[6,1],[7,1],[1,2],[3,2],[4,2],[6,2],[1,3],[3,3],[4,3],[6,3],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[1,5],[3,5],[4,5],[6,5],[0,6],[1,6],[2,6],[3,6],[4,6],[5,6],[6,6],[7,6]] }),
                () => ({ mission: 'I 조각 4개와 L 조각 4개를 모두 조합해 32칸 복합 도형을 완성하세요.', pieces: ['I', 'I', 'I', 'I', 'L', 'L', 'L', 'L'], initialCells: [[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]]], target: [[0,0],[1,0],[2,0],[3,0],[6,0],[7,0],[3,1],[4,1],[5,1],[6,1],[7,1],[2,2],[3,2],[4,2],[7,2],[3,3],[4,3],[0,4],[3,4],[4,4],[5,4],[0,5],[1,5],[2,5],[3,5],[4,5],[0,6],[1,6],[4,6],[5,6],[6,6],[7,6]] }),
                () => ({ mission: 'O 조각 4개와 T 조각 4개를 모두 조합해 32칸 대칭 도형을 완성하세요.', pieces: ['O', 'O', 'O', 'O', 'T', 'T', 'T', 'T'], initialCells: [[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]],[[0,0],[1,0],[2,0],[1,1]]], target: [[0,0],[1,0],[3,0],[5,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[6,1],[1,2],[2,2],[3,2],[4,2],[5,2],[1,3],[2,3],[3,3],[4,3],[5,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[1,5],[3,5],[5,5],[6,5]] }),
                () => ({ mission: 'O 조각 4개와 L 조각 4개를 모두 조합해 32칸 복합 도형을 완성하세요.', pieces: ['O', 'O', 'O', 'O', 'L', 'L', 'L', 'L'], initialCells: [[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]]], target: [[1,0],[2,0],[3,0],[4,0],[1,1],[2,1],[3,1],[4,1],[6,1],[0,2],[1,2],[2,2],[4,2],[5,2],[6,2],[0,3],[6,3],[0,4],[1,4],[2,4],[4,4],[5,4],[6,4],[0,5],[2,5],[3,5],[4,5],[5,5],[2,6],[3,6],[4,6],[5,6]] }),
                () => ({ mission: 'I 조각 4개와 O 조각 4개를 모두 조합해 32칸 대칭 도형을 완성하세요.', pieces: ['I', 'I', 'I', 'I', 'O', 'O', 'O', 'O'], initialCells: [[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[2,0],[3,0]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]],[[0,0],[1,0],[0,1],[1,1]]], target: [[0,0],[1,0],[2,0],[3,0],[4,0],[5,0],[6,0],[7,0],[0,1],[1,1],[2,1],[5,1],[6,1],[7,1],[0,2],[1,2],[2,2],[5,2],[6,2],[7,2],[0,3],[1,3],[2,3],[5,3],[6,3],[7,3],[0,4],[1,4],[2,4],[5,4],[6,4],[7,4]] }),
                () => ({ mission: 'L 조각 4개와 Z 조각 4개를 모두 조합해 32칸 복합 도형을 완성하세요.', pieces: ['L', 'L', 'L', 'L', 'Z', 'Z', 'Z', 'Z'], initialCells: [[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[2,0],[0,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]],[[0,0],[1,0],[1,1],[2,1]]], target: [[1,0],[2,0],[5,0],[6,0],[1,1],[2,1],[3,1],[4,1],[6,1],[7,1],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[0,4],[1,4],[3,4],[4,4],[5,4],[6,4],[1,5],[2,5],[5,5],[6,5]] })
            ]}
        ],
        pentomino: [
            {
                level: 1, title: '1단계', desc: '주어진 3조각을 돌리고 뒤집어 도형 완성 (15칸)', ruleBadge: '3조각 모두 사용',
                problems: [
                    () => ({ label: '📐 3×5 직사각형', pieces: ['P', 'U', 'L'], target: [[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2]] }),
                    () => ({ label: '🏰 쌍둥이 성곽', pieces: ['T', 'U', 'V'], target: [[0,0],[2,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[0,3],[4,3]] }),
                    () => ({ label: '⛰️ 계단 언덕', pieces: ['W', 'P', 'I'], target: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3]] }),
                    () => ({ label: '🎡 날개 바람개비', pieces: ['X', 'F', 'Z'], target: [[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3]] }),
                    () => ({ label: '🏹 화살표 촉', pieces: ['Y', 'N', 'P'], target: [[2,0],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[1,4],[2,4],[3,4]] }),
                    () => ({ label: '⛵ 돛단배', pieces: ['L', 'V', 'I'], target: [[2,0],[3,0],[4,0],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3]] }),
                    () => ({ label: '🛡️ 육각 방패', pieces: ['T', 'W', 'U'], target: [[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3],[2,4]] }),
                    () => ({ label: '🚀 우주 왕복선', pieces: ['F', 'Y', 'Z'], target: [[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[1,3],[2,3],[3,3],[4,3]] }),
                    () => ({ label: '🖼️ ㄷ자 액자', pieces: ['U', 'L', 'N'], target: [[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[0,2],[1,2],[2,2],[0,3],[1,3],[0,4],[1,4],[2,4],[3,4]] }),
                    () => ({ label: '💎 다이아 원석', pieces: ['X', 'V', 'P'], target: [[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[1,3],[2,3],[3,3],[1,4],[2,4]] }),
                    () => ({ label: '🌉 아치 다리', pieces: ['I', 'T', 'L'], target: [[0,0],[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[3,2],[4,2],[0,3]] }),
                    () => ({ label: '👑 황금 왕관', pieces: ['W', 'U', 'X'], target: [[0,0],[2,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3]] })
                ]
            },
            {
                level: 2, title: '2단계', desc: '주어진 4조각을 돌리고 뒤집어 도형 완성 (20칸)', ruleBadge: '4조각 모두 사용',
                problems: [
                    () => ({ pieces: ['P', 'U', 'L', 'Y'], target: [[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3],[0,4],[1,4],[2,4],[3,4]] }),
                    () => ({ pieces: ['N', 'V', 'P', 'W'], target: [[2,0],[1,1],[2,1],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[0,5],[1,5],[2,5]] }),
                    () => ({ pieces: ['L', 'U', 'P', 'I'], target: [[1,0],[5,0],[1,1],[2,1],[4,1],[5,1],[6,1],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3]] }),
                    () => ({ pieces: ['L', 'X', 'U', 'T'], target: [[0,0],[3,0],[4,0],[5,0],[0,1],[2,1],[3,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3]] }),
                    () => ({ pieces: ['P', 'U', 'Y', 'I'], target: [[5,0],[0,1],[1,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[1,3],[2,3],[3,3],[4,3],[5,3],[1,4],[2,4],[3,4],[4,4],[5,4]] }),
                    () => ({ pieces: ['F', 'L', 'Z', 'W'], target: [[4,0],[5,0],[1,1],[2,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]] }),
                    () => ({ pieces: ['V', 'U', 'Y', 'W'], target: [[2,0],[3,0],[4,0],[0,1],[2,1],[3,1],[4,1],[6,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[0,3],[1,3],[2,3],[4,3],[5,3]] }),
                    () => ({ pieces: ['N', 'T', 'V', 'P'], target: [[4,0],[1,1],[3,1],[4,1],[5,1],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[0,4],[1,4],[2,4],[3,4]] }),
                    () => ({ pieces: ['U', 'X', 'N', 'P'], target: [[1,0],[2,0],[3,0],[1,1],[2,1],[3,1],[1,2],[2,2],[3,2],[4,2],[2,3],[3,3],[4,3],[5,3],[6,3],[2,4],[3,4],[4,4],[5,4],[6,4]] }),
                    () => ({ pieces: ['P', 'F', 'Y', 'W'], target: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3]] }),
                    () => ({ pieces: ['L', 'X', 'U', 'T'], target: [[3,0],[2,1],[3,1],[4,1],[2,2],[3,2],[4,2],[5,2],[0,3],[2,3],[3,3],[4,3],[5,3],[0,4],[1,4],[2,4],[3,4],[4,4],[5,4],[6,4]] }),
                    () => ({ pieces: ['P', 'U', 'T', 'I'], target: [[4,0],[5,0],[6,0],[4,1],[5,1],[6,1],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3],[7,3]] })
                ]
            },
            {
                level: 3, title: '3단계', desc: '주어진 5조각 중 꼭 맞는 4조각 선택하기 (20칸)', ruleBadge: '5개 중 4개 선택', requiredCount: 4,
                problems: [
                    () => ({ pieces: ['X', 'Z', 'L', 'P', 'U'], target: [[1,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3]] }),
                    () => ({ pieces: ['P', 'T', 'N', 'L', 'I'], target: [[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3]] }),
                    () => ({ pieces: ['Y', 'V', 'X', 'W', 'P'], target: [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3],[0,4],[1,4],[2,4],[3,4],[4,4]] }),
                    () => ({ pieces: ['F', 'U', 'P', 'I', 'X'], target: [[4,0],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4],[1,5],[2,5]] }),
                    () => ({ pieces: ['W', 'F', 'N', 'I', 'Z'], target: [[3,0],[4,0],[5,0],[1,1],[2,1],[3,1],[4,1],[5,1],[1,2],[2,2],[3,2],[4,2],[2,3],[3,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4]] }),
                    () => ({ pieces: ['T', 'V', 'Z', 'L', 'W'], target: [[2,0],[3,0],[1,1],[2,1],[3,1],[4,1],[5,1],[1,2],[2,2],[3,2],[4,2],[5,2],[6,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[6,3]] }),
                    () => ({ pieces: ['X', 'P', 'U', 'Y', 'L'], target: [[1,0],[0,1],[1,1],[2,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[0,3],[1,3],[2,3],[3,3],[4,3],[0,4],[1,4],[2,4],[3,4],[4,4]] }),
                    () => ({ pieces: ['V', 'F', 'N', 'Z', 'Y'], target: [[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[5,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[0,3],[1,3],[2,3],[3,3],[4,3],[5,3],[3,4]] }),
                    () => ({ pieces: ['U', 'X', 'T', 'I', 'V'], target: [[0,0],[1,0],[2,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[1,3],[2,3],[3,3],[4,3],[5,3]] }),
                    () => ({ pieces: ['P', 'L', 'W', 'Y', 'N'], target: [[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[4,3],[2,4],[3,4],[4,4],[3,5]] }),
                    () => ({ pieces: ['Y', 'F', 'X', 'Z', 'T'], target: [[1,0],[3,0],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2],[5,2],[1,3],[2,3],[3,3],[4,3],[1,4],[2,4],[3,4],[4,4]] }),
                    () => ({ pieces: ['N', 'P', 'U', 'I', 'F'], target: [[1,0],[2,0],[3,0],[4,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3],[4,3],[1,4],[3,4],[4,4]] })
                ]
            },
            {
                level: 4, title: '4단계 (트리플 도전)', desc: '12조각 중 서로 다른 2조각으로 같은 모양 3가지 방법으로 완성!', ruleBadge: '트리플 3가지 방법', isTriple: true,
                problems: [
                    () => ({ label: 'P형 모양', pieces: PENTO_ALL_IDS, target: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1],[0,2],[1,2],[0,3],[1,3]] }),
                    () => ({ label: '열쇠형 모양', pieces: PENTO_ALL_IDS, target: [[1,0],[2,0],[0,1],[1,1],[0,2],[1,2],[2,2],[0,3],[1,3],[2,3]] }),
                    () => ({ label: '계단형 모양', pieces: PENTO_ALL_IDS, target: [[1,0],[2,0],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[4,2]] }),
                    () => ({ label: '오리형 모양', pieces: PENTO_ALL_IDS, target: [[3,0],[4,0],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[1,3]] }),
                    () => ({ label: '권총형 모양', pieces: PENTO_ALL_IDS, target: [[1,0],[1,1],[2,1],[3,1],[4,1],[0,2],[1,2],[2,2],[3,2],[4,2]] }),
                    () => ({ label: 'ㄷ자형 모양', pieces: PENTO_ALL_IDS, target: [[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[0,2],[2,2],[3,2]] })
                ]
            }
        ],
        geoboard: [
            {
                level: 1,
                title: '1단계',
                activityName: '빠진 꼭짓점 찾기',
                grade: '3~4학년',
                cols: 5,
                rows: 5,
                problems: [
                    {
                        id: 1,
                        given: [[0,0], [2,0], [2,2]],
                        condition: '정사각형을 완성하세요.',
                        answers: [[0,2]],
                        hint: '가로와 세로가 모두 2칸이 되려면 왼쪽 위 (0, 2) 핀에 걸어야 해요.'
                    },
                    {
                        id: 2,
                        given: [[1,1], [4,1], [4,3]],
                        condition: '직사각형을 완성하세요.',
                        answers: [[1,3]],
                        hint: '아랫변은 가로 3칸, 오른쪽 변은 세로 2칸이에요. 마주 보는 왼쪽 위 핀을 찾아보세요.'
                    },
                    {
                        id: 3,
                        given: [[0,0], [3,0]],
                        condition: '둘째 핀에서 위로 두 칸 떨어진 핀을 골라 직각삼각형을 완성하세요.',
                        answers: [[3,2]],
                        hint: '둘째 핀 (3, 0)에서 수직으로 위로 2칸 올라간 핀을 눌러 보세요.'
                    },
                    {
                        id: 4,
                        given: [[2,0], [4,2], [2,4]],
                        condition: '기울어진 정사각형을 완성하세요.',
                        answers: [[0,2]],
                        hint: '마름모처럼 기울어진 정사각형이에요. 오른쪽 꼭짓점 (4, 2)와 마주 보는 왼쪽 핀을 찾아보세요.'
                    },
                    {
                        id: 5,
                        given: [[0,1], [2,1], [3,3]],
                        condition: '마주 보는 두 쌍의 변이 각각 평행한 사각형을 완성하세요.',
                        answers: [[1,3]],
                        hint: '아랫변은 오른쪽으로 두 칸이에요. 윗변도 같은 방향으로 같은 길이가 되려면 어느 핀에 걸어야 할까요?'
                    },
                    {
                        id: 6,
                        given: [[1,0], [3,1], [3,3]],
                        condition: '평행사변형을 완성하세요.',
                        answers: [[1,2]],
                        hint: '오른쪽 변이 세로로 2칸 올라갔으니, 왼쪽 변도 (1, 0)에서 위로 2칸 올라간 핀을 골라야 해요.'
                    },
                    {
                        id: 7,
                        given: [[0,0], [4,0], [3,2]],
                        condition: '윗변과 아랫변이 평행하고, 윗변이 두 칸인 사다리꼴을 완성하세요.',
                        answers: [[1,2]],
                        hint: '윗변이 가로로 2칸이 되려면 (3, 2)에서 왼쪽으로 2칸 이동한 핀에 걸어야 해요.'
                    },
                    {
                        id: 8,
                        given: [[0,2], [2,1], [4,2]],
                        condition: '네 변의 길이가 모두 같은 마름모를 완성하세요.',
                        answers: [[2,3]],
                        hint: '아래쪽 꼭짓점 (2, 1)과 위아래 대칭이 되도록 가운데 줄 위쪽 핀을 찾아보세요.'
                    },
                    {
                        id: 9,
                        given: [[1,1], [3,2], [2,4]],
                        condition: '기울어진 정사각형을 완성하세요.',
                        answers: [[0,3]],
                        hint: '첫째 핀에서 오른쪽으로 2칸, 위로 1칸 이동했어요. 셋째 핀 (2, 4)에서 왼쪽으로 2칸, 아래로 1칸 이동한 핀을 찾아보세요.'
                    },
                    {
                        id: 10,
                        given: [[2,1], [4,2], [3,4]],
                        condition: '기울어진 정사각형을 완성하고, 마주 보는 변 한 쌍을 짚어 보세요.',
                        answers: [[1,3]],
                        hint: '셋째 핀 (3, 4)에서 왼쪽으로 2칸, 아래로 1칸 내려간 (1, 3) 핀을 찾아보세요.',
                        reflection: '완성된 기울어진 정사각형에서 서로 나란히 마주 보는 두 변(평행한 변) 한 쌍을 손가락으로 짚어 확인해 보세요!'
                    },
                    {
                        id: 11,
                        multi: true,
                        given: [[0,0], [2,0], [2,2]],
                        condition: '윗변과 아랫변이 평행하고 윗변이 아랫변보다 짧은 사다리꼴을 만들 수 있는 핀을 모두 고르세요.',
                        answers: [[1,2]],
                        hint: '아랫변이 2칸이므로, 높이가 2인 줄에서 윗변이 1칸이 되는 핀을 고르세요. (0, 2)를 고르면 윗변도 2칸이 되어 직사각형이 됩니다!'
                    },
                    {
                        id: 12,
                        multi: true,
                        given: [[0,0], [4,0], [4,2]],
                        condition: '윗변과 아랫변이 평행하고 윗변이 아랫변보다 짧은 사다리꼴을 만들 수 있는 핀을 모두 고르세요.',
                        answers: [[1,2], [2,2], [3,2]],
                        hint: '아랫변이 4칸이에요. 높이가 2인 줄에서 윗변이 1칸, 2칸, 3칸이 되게 하는 세 개의 핀을 모두 골라 보세요!'
                    }
                ]
            },
            {
                level: 2,
                title: '2단계',
                activityName: '고무줄 하나로 도형 만들기',
                grade: '3~5학년',
                cols: 5,
                rows: 5,
                problems: [
                    {
                        id: 1,
                        condition: '한 변이 핀 사이 두 칸인 정사각형을 만드세요.',
                        hint: '가로 2칸, 세로 2칸이 되도록 네 꼭짓점을 순서대로 누른 뒤 첫 핀을 다시 눌러 닫아 보세요.',
                        sample: [[0,0], [2,0], [2,2], [0,2]],
                        validate: (info) => info.isSquare && info.sideLenSq === 4
                    },
                    {
                        id: 2,
                        condition: '가로 3칸, 세로 2칸인 직사각형을 만드세요.',
                        hint: '가로 길이가 3칸, 세로 길이가 2칸인 직사각형을 만들어 보세요.',
                        sample: [[0,0], [3,0], [3,2], [0,2]],
                        validate: (info) => info.isAxisRect && info.width === 3 && info.height === 2
                    },
                    {
                        id: 3,
                        condition: '직각을 이루는 두 변이 각각 2칸, 1칸인 직각삼각형을 만드세요.',
                        hint: '세 꼭짓점을 연결해 직각(ㄱ자 모서리)을挟는 두 변의 길이가 2칸과 1칸이 되게 하세요.',
                        sample: [[0,0], [2,0], [0,1]],
                        validate: (info) => info.isRightTriangle && info.legLengthsSorted[0] === 1 && info.legLengthsSorted[1] === 2
                    },
                    {
                        id: 4,
                        condition: '고무줄에 닿는 핀이 8개인 정사각형을 만드세요.',
                        hint: '꼭짓점 4개와 각 변의 한가운데 핀 4개를 합쳐 닿는 핀이 8개가 되려면 한 변이 2칸인 정사각형을 만드세요.',
                        sample: [[0,0], [2,0], [2,2], [0,2]],
                        validate: (info) => info.isSquare && info.boundaryCount === 8
                    },
                    {
                        id: 5,
                        condition: '닿는 핀이 6개이고 안에 핀이 없는 직사각형을 만드세요.',
                        hint: '꼭짓점 네 곳을 먼저 세고, 변 가운데에 닿는 핀을 찾아보세요. 가로 2칸, 세로 1칸 직사각형은 어떨까요?',
                        sample: [[0,0], [2,0], [2,1], [0,1]],
                        validate: (info) => info.isRectangle && info.boundaryCount === 6 && info.interiorCount === 0
                    },
                    {
                        id: 6,
                        condition: '닿는 핀이 6개이고 안에 핀이 없는 직각삼각형을 만드세요.',
                        hint: '직각을 이루는 두 변을 각각 2칸, 2칸으로 하면 변 가운데 핀까지 총 6개가 닿고 안쪽 핀은 0개가 돼요.',
                        sample: [[0,0], [2,0], [0,2]],
                        validate: (info) => info.isRightTriangle && info.boundaryCount === 6 && info.interiorCount === 0
                    },
                    {
                        id: 7,
                        condition: '네 변이 모두 기울어져 있고 안에 핀이 1개인 정사각형을 만드세요.',
                        hint: '마름모 방향으로 기울어진 작은 정사각형을 만들어 한가운데 핀 1개가 안에 들어가게 해 보세요.',
                        sample: [[0,1], [1,0], [2,1], [1,2]],
                        validate: (info) => info.isSquare && info.allEdgesTilted && info.interiorCount === 1
                    },
                    {
                        id: 8,
                        condition: '윗변과 아랫변이 가로 방향이고, 닿는 핀이 6개인 평행사변형을 만드세요. 직각이 생기지 않게 하세요.',
                        hint: '윗변과 아랫변을 각각 가로 2칸으로 두고, 윗변을 오른쪽이나 왼쪽으로 1칸 비스듬히 밀어 보세요.',
                        sample: [[0,0], [2,0], [3,1], [1,1]],
                        validate: (info) => info.isParallelogram && !info.isRectangle && info.hasHorizontalPair && info.boundaryCount === 6
                    },
                    {
                        id: 9,
                        condition: '윗변과 아랫변이 평행하고 길이가 다른 사다리꼴을 만드세요. 닿는 핀은 7개입니다.',
                        hint: '아랫변을 3칸(핀 4개), 윗변을 2칸(핀 3개), 높이를 1칸으로 만들면 닿는 핀이 모두 7개가 돼요.',
                        sample: [[0,0], [3,0], [2,1], [0,1]],
                        validate: (info) => info.isTrapezoid && info.boundaryCount === 7
                    },
                    {
                        id: 10,
                        condition: '닿는 핀이 6개이고 안에 핀이 1개인 오각형을 만드세요.',
                        hint: '꼭짓점 5개와 변 위 핀 1개가 닿으면서 가운데 핀 1개를 둘러싸는 오각형을 만들어 보세요.',
                        sample: [[0,0], [2,0], [2,1], [1,2], [0,1]],
                        validate: (info) => info.vertexCount === 5 && info.boundaryCount === 6 && info.interiorCount === 1
                    },
                    {
                        id: 11,
                        condition: '닿는 핀이 6개이고 안에 핀이 2개인 육각형을 만드세요.',
                        hint: '변 중간에 핀이 닿지 않도록 꼭짓점 6개만으로 가로로 긴 육각형을 만들어 안에 핀 2개를 넣어 보세요.',
                        sample: [[0,1], [1,0], [2,0], [3,1], [2,2], [1,2]],
                        validate: (info) => info.vertexCount === 6 && info.boundaryCount === 6 && info.interiorCount === 2
                    },
                    {
                        id: 12,
                        condition: '꼭짓점이 6개이고 그중 들어간 꼭짓점이 1개인 도형을 만드세요. 닿는 핀은 12개, 안에 있는 핀은 3개입니다.',
                        hint: 'ㄱ자 모양처럼 한쪽 모서리가 안으로 쏙 들어간 육각형(들어간 꼭짓점 1개)을 만들어 보세요!',
                        sample: [[0,0], [3,0], [3,2], [2,2], [2,3], [0,3]],
                        validate: (info) => info.vertexCount === 6 && info.concaveCount === 1 && info.boundaryCount === 12 && info.interiorCount === 3
                    }
                ]
            },
            {
                level: 3,
                title: '3단계',
                activityName: '도형 바꾸기와 다른 답 찾기',
                grade: '4~6학년',
                cols: 5,
                rows: 5,
                problems: [
                    {
                        id: 1,
                        mode: 'transform',
                        base: [[0,0], [2,0], [2,2], [0,2]],
                        baseLabel: '정사각형 2×2',
                        condition: '직사각형으로 바꾸세요. 닿는 핀을 8개에서 10개로 늘리세요.',
                        hint: '가로 또는 세로 한쪽 변을 1칸 더 늘려 가로 3칸, 세로 2칸(또는 가로 2칸, 세로 3칸) 직사각형으로 바꿔 보세요.',
                        sample: [[0,0], [3,0], [3,2], [0,2]],
                        validate: (info) => info.isRectangle && info.boundaryCount === 10
                    },
                    {
                        id: 2,
                        mode: 'transform',
                        base: [[0,0], [3,0], [3,2], [0,2]],
                        baseLabel: '직사각형 3×2',
                        condition: '닿는 핀이 8개이고 안에 핀이 1개인 정사각형으로 바꾸세요.',
                        hint: '가로 3칸을 2칸으로 줄여 2×2 정사각형으로 만들면 닿는 핀 8개, 안에 핀 1개가 됩니다.',
                        sample: [[0,0], [2,0], [2,2], [0,2]],
                        validate: (info) => info.isSquare && info.boundaryCount === 8 && info.interiorCount === 1
                    },
                    {
                        id: 3,
                        mode: 'transform',
                        base: [[0,0], [2,0], [0,2]],
                        baseLabel: '직각삼각형 (2×2)',
                        condition: '닿는 핀은 6개, 안에 있는 핀은 0개로 유지하며 직사각형으로 바꾸세요.',
                        hint: '세로 2칸을 1칸으로 줄이고 오른쪽 위 꼭짓점을 추가해 가로 2칸, 세로 1칸 직사각형을 만들어 보세요.',
                        sample: [[0,0], [2,0], [2,1], [0,1]],
                        validate: (info) => info.isRectangle && info.boundaryCount === 6 && info.interiorCount === 0
                    },
                    {
                        id: 4,
                        mode: 'transform',
                        base: [[0,0], [2,0], [2,1], [0,1]],
                        baseLabel: '직사각형 2×1',
                        condition: '닿는 핀은 6개로 유지하며 직각이 없는 평행사변형으로 바꾸세요.',
                        hint: '윗변 두 꼭짓점을 함께 오른쪽(또는 왼쪽)으로 1칸씩 밀어 기울어진 평행사변형을 만들어 보세요.',
                        sample: [[0,0], [2,0], [3,1], [1,1]],
                        validate: (info) => info.isParallelogram && !info.isRectangle && info.boundaryCount === 6
                    },
                    {
                        id: 5,
                        mode: 'transform',
                        oneVertexMove: true,
                        base: [[0,0], [3,0], [3,1], [0,1]],
                        baseLabel: '직사각형 3×1',
                        condition: '오른쪽 위 꼭짓점 하나를 한 칸 옮겨 윗변과 아랫변의 길이가 다른 사다리꼴을 만드세요.',
                        hint: '오른쪽 위 꼭짓점 (3, 1)만 왼쪽으로 한 칸 옮겨 (2, 1)에 놓아 보세요!',
                        sample: [[0,0], [3,0], [2,1], [0,1]],
                        validate: (info) => info.isTrapezoid
                    },
                    {
                        id: 6,
                        mode: 'transform',
                        oneVertexMove: true,
                        base: [[0,0], [3,0], [2,1], [0,1]],
                        baseLabel: '사다리꼴',
                        condition: '꼭짓점 하나만 옮겨 가로 3칸, 세로 1칸인 직사각형으로 바꾸세요.',
                        hint: '오른쪽 위 꼭짓점 (2, 1)을 오른쪽으로 한 칸 옮겨 (3, 1)에 놓아 직사각형을 완성하세요.',
                        sample: [[0,0], [3,0], [3,1], [0,1]],
                        validate: (info) => info.isAxisRect && info.width === 3 && info.height === 1
                    },
                    {
                        id: 7,
                        mode: 'transform',
                        base: [[0,0], [2,0], [2,2], [0,2]],
                        baseLabel: '정사각형 2×2',
                        condition: '안에 핀이 1개인 조건을 유지하며 네 변이 모두 기울어진 정사각형으로 바꾸세요.',
                        hint: '가운데 핀 (1, 1)을 둘러싸도록 네 변의 중점 (1,0), (2,1), (1,2), (0,1)을 꼭짓점으로 연결해 보세요.',
                        sample: [[0,1], [1,0], [2,1], [1,2]],
                        validate: (info) => info.isSquare && info.allEdgesTilted && info.interiorCount === 1
                    },
                    {
                        id: 8,
                        mode: 'transform',
                        base: [[0,0], [2,0], [0,2]],
                        baseLabel: '직각삼각형 (닿는 6, 안 0)',
                        condition: '닿는 핀을 6개로 유지하면서 안에 핀이 1개 있는 직각삼각형으로 바꾸세요.',
                        hint: '밑변을 2칸에서 3칸으로 늘려 (0,0) → (3,0) → (0,2) 직각삼각형을 만들어 보세요!',
                        sample: [[0,0], [3,0], [0,2]],
                        validate: (info) => info.isRightTriangle && info.boundaryCount === 6 && info.interiorCount === 1,
                        reflection: '닿는 핀 개수는 6개로 그대로인데, 안에 있는 핀 개수는 0개에서 1개로 어떻게 달라졌나요? 빗변의 기울기를 비교해 보세요!'
                    },
                    {
                        id: 9,
                        mode: 'transform',
                        base: [[0,0], [2,0], [2,1], [1,2], [0,1]],
                        baseLabel: '오각형 (닿는 6, 안 1)',
                        condition: '닿는 핀을 6개로 유지하며, 안에 핀이 2개인 육각형으로 바꾸세요.',
                        hint: '2단계 11번에서 만든 육각형처럼 변 중간에 핀이 닿지 않게 꼭짓점 6개로 핀 2개를 감싸 보세요.',
                        sample: [[0,1], [1,0], [2,0], [3,1], [2,2], [1,2]],
                        validate: (info) => info.vertexCount === 6 && info.boundaryCount === 6 && info.interiorCount === 2
                    },
                    {
                        id: 10,
                        mode: 'transform',
                        base: [[0,0], [3,0], [3,3], [0,3]],
                        baseLabel: '정사각형 3×3 (닿는 12, 안 4)',
                        condition: '닿는 핀은 12개로 유지하세요. 꼭짓점 6개 중 들어간 꼭짓점이 1개가 되도록 바꾸세요.',
                        hint: '3×3 정사각형의 한쪽 모서리를 1×1만큼 안으로 접어 넣어 ㄱ자 모양의 육각형을 만들어 보세요!',
                        sample: [[0,0], [3,0], [3,2], [2,2], [2,3], [0,3]],
                        validate: (info) => info.vertexCount === 6 && info.concaveCount === 1 && info.boundaryCount === 12,
                        reflection: '닿는 핀 개수가 12개로 그대로인데, 안에 있는 핀 개수는 4개에서 3개로 어떻게 달라졌나요?'
                    },
                    {
                        id: 11,
                        mode: 'twin',
                        condition: '닿는 핀이 각각 8개인 사각형을 두 개 만드세요. 하나는 정사각형, 하나는 가로와 세로 길이가 다른 직사각형입니다.',
                        hint: '왼쪽 판에는 2×2 정사각형을, 오른쪽 판에는 3×1(또는 1×3) 직사각형을 만들어 보세요!',
                        validateTwin: (i1, i2) => {
                            if (i1.boundaryCount !== 8 || i2.boundaryCount !== 8) return { ok: false, msg: '두 사각형 모두 닿는 핀이 8개여야 해요.' };
                            const oneSq = i1.isSquare && i2.isRectangle && !i2.isSquare;
                            const twoSq = i2.isSquare && i1.isRectangle && !i1.isSquare;
                            if (!oneSq && !twoSq) return { ok: false, msg: '하나는 정사각형, 다른 하나는 가로와 세로가 다른 직사각형이어야 해요.' };
                            return { ok: true };
                        }
                    },
                    {
                        id: 12,
                        mode: 'twin',
                        condition: '닿는 핀이 각각 6개이고 안에 핀이 각각 1개인 도형을 두 개 만드세요. 하나는 직각삼각형, 하나는 오각형입니다.',
                        hint: '한쪽 판에는 (0,0)-(3,0)-(0,2) 직각삼각형을, 다른 판에는 2단계 10번 오각형을 만들어 보세요!',
                        validateTwin: (i1, i2) => {
                            if (i1.boundaryCount !== 6 || i2.boundaryCount !== 6 || i1.interiorCount !== 1 || i2.interiorCount !== 1) {
                                return { ok: false, msg: '두 도형 모두 닿는 핀 6개, 안에 있는 핀 1개 조건을 만족해야 해요.' };
                            }
                            const condA = i1.isRightTriangle && i2.vertexCount === 5;
                            const condB = i2.isRightTriangle && i1.vertexCount === 5;
                            if (!condA && !condB) return { ok: false, msg: '하나는 직각삼각형, 다른 하나는 오각형으로 만들어 보세요.' };
                            return { ok: true };
                        }
                    }
                ]
            },
            {
                level: 4,
                title: '4단계',
                activityName: '고무줄 두 개로 도형 만들기',
                grade: '5~6학년',
                cols: 9,
                rows: 5,
                problems: [
                    {
                        id: 1,
                        condition: '정사각형 두 개를 만드세요. 두 고무줄에 닿는 핀은 모두 8개입니다.',
                        hint: '1×1 정사각형 두 개(4개 + 4개 = 8개)를 서로 떨어뜨려 배치해 보세요.',
                        validatePair: (r, b) => {
                            if (!r.isSquare || !b.isSquare) return { ok: false, msg: '빨간 도형과 파란 도형 모두 정사각형이어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 8) return { ok: false, msg: `두 고무줄에 닿는 핀의 합이 ${r.boundaryCount + b.boundaryCount}개예요. 모두 8개가 되게 하세요.` };
                            return { ok: true };
                        }
                    },
                    {
                        id: 2,
                        condition: '크기가 다른 정사각형 두 개를 만드세요. 닿는 핀은 모두 12개입니다.',
                        hint: '작은 1×1 정사각형(닿는 핀 4개)과 2×2 정사각형(닿는 핀 8개)을 떨어뜨려 만들어 보세요.',
                        validatePair: (r, b) => {
                            if (!r.isSquare || !b.isSquare) return { ok: false, msg: '두 도형 모두 정사각형이어야 해요.' };
                            if (r.area2 === b.area2) return { ok: false, msg: '두 정사각형의 크기가 서로 달라야 해요!' };
                            if (r.boundaryCount + b.boundaryCount !== 12) return { ok: false, msg: `닿는 핀의 합이 ${r.boundaryCount + b.boundaryCount}개예요. 모두 12개가 되게 하세요.` };
                            return { ok: true };
                        }
                    },
                    {
                        id: 3,
                        condition: '정사각형과 직각삼각형을 하나씩 만드세요. 닿는 핀은 모두 14개입니다.',
                        hint: '2×2 정사각형(닿는 핀 8개)과 직각을 낀 변이 2칸·2칸인 직각삼각형(닿는 핀 6개)을 조합해 보세요.',
                        validatePair: (r, b) => {
                            const hasPair = (r.isSquare && b.isRightTriangle) || (b.isSquare && r.isRightTriangle);
                            if (!hasPair) return { ok: false, msg: '정사각형 하나와 직각삼각형 하나를 만들어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 14) return { ok: false, msg: `닿는 핀의 합이 ${r.boundaryCount + b.boundaryCount}개예요. 모두 14개가 되게 하세요.` };
                            return { ok: true };
                        }
                    },
                    {
                        id: 4,
                        condition: '직사각형과 직각이 없는 평행사변형을 하나씩 만드세요. 닿는 핀은 모두 12개입니다. 빨간 도형은 가로가 세로보다 길게 만드세요.',
                        hint: '빨간 도형은 가로 2칸·세로 1칸 직사각형(6개), 파란 도형은 닿는 핀 6개인 기울어진 평행사변형으로 만들어 보세요.',
                        validatePair: (r, b) => {
                            if (!r.isRectangle || r.width <= r.height) return { ok: false, msg: '빨간 도형은 가로가 세로보다 긴 직사각형이어야 해요.' };
                            if (!b.isParallelogram || b.isRectangle) return { ok: false, msg: '파란 도형은 직각이 없는 평행사변형이어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 12) return { ok: false, msg: `닿는 핀의 합이 ${r.boundaryCount + b.boundaryCount}개예요. 모두 12개가 되게 하세요.` };
                            return { ok: true };
                        }
                    },
                    {
                        id: 5,
                        condition: '네 변이 모두 기울어진 정사각형을 두 개 만드세요. 닿는 핀은 모두 8개, 안에 있는 핀은 모두 2개입니다.',
                        hint: '기울어진 1칸짜리 정사각형(닿는 핀 4개, 안쪽 핀 1개) 두 개를 떨어뜨려 배치해 보세요.',
                        validatePair: (r, b) => {
                            if (!r.isSquare || !r.allEdgesTilted || !b.isSquare || !b.allEdgesTilted) return { ok: false, msg: '두 도형 모두 네 변이 기울어진 정사각형이어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 8 || r.interiorCount + b.interiorCount !== 2) {
                                return { ok: false, msg: `닿는 핀 합(8개)과 안에 있는 핀 합(2개) 조건을 확인해 보세요.` };
                            }
                            return { ok: true };
                        }
                    },
                    {
                        id: 6,
                        condition: '빨간 직각삼각형에는 핀 4개, 파란 직각삼각형에는 핀 6개가 닿게 하세요.',
                        hint: '빨강은 밑변 2·높이 1 직각삼각형(4개), 파랑은 밑변 2·높이 2 직각삼각형(6개)으로 만들어 보세요.',
                        validatePair: (r, b) => {
                            if (!r.isRightTriangle || r.boundaryCount !== 4) return { ok: false, msg: `빨간 도형은 닿는 핀이 4개인 직각삼각형이어야 해요. (현재 ${r.boundaryCount}개)` };
                            if (!b.isRightTriangle || b.boundaryCount !== 6) return { ok: false, msg: `파란 도형은 닿는 핀이 6개인 직각삼각형이어야 해요. (현재 ${b.boundaryCount}개)` };
                            return { ok: true };
                        }
                    },
                    {
                        id: 7,
                        condition: '윗변과 아랫변의 길이가 다른 사다리꼴과 오각형을 만드세요. 닿는 핀은 모두 13개입니다.',
                        hint: '닿는 핀 7개인 사다리꼴과 닿는 핀 6개인 오각형을 떨어뜨려 배치해 보세요.',
                        validatePair: (r, b) => {
                            const hasPair = (r.isTrapezoid && b.vertexCount === 5) || (b.isTrapezoid && r.vertexCount === 5);
                            if (!hasPair) return { ok: false, msg: '사다리꼴 하나와 오각형 하나를 만들어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 13) return { ok: false, msg: `닿는 핀의 합이 ${r.boundaryCount + b.boundaryCount}개예요. 모두 13개가 되게 하세요.` };
                            return { ok: true };
                        }
                    },
                    {
                        id: 8,
                        condition: '육각형과 직각이 없는 평행사변형을 만드세요. 닿는 핀은 모두 12개, 안에 있는 핀은 모두 2개입니다.',
                        hint: '닿는 핀 6개·안쪽 핀 2개인 육각형과 닿는 핀 6개·안쪽 핀 0개인 평행사변형을 함께 배치해 보세요.',
                        validatePair: (r, b) => {
                            const hasPair = (r.vertexCount === 6 && b.isParallelogram && !b.isRectangle) ||
                                            (b.vertexCount === 6 && r.isParallelogram && !r.isRectangle);
                            if (!hasPair) return { ok: false, msg: '육각형 하나와 직각이 없는 평행사변형 하나를 만들어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 12 || r.interiorCount + b.interiorCount !== 2) {
                                return { ok: false, msg: '닿는 핀 모두 12개, 안에 있는 핀 모두 2개 조건을 확인해 보세요.' };
                            }
                            return { ok: true };
                        }
                    },
                    {
                        id: 9,
                        condition: '정사각형과 가로가 세로보다 긴 직사각형을 만드세요. 닿는 핀은 모두 18개, 안에 있는 핀은 모두 3개입니다.',
                        hint: '2×2 정사각형(닿는 8, 안 1)과 3×2 직사각형(닿는 10, 안 2)을 떨어뜨려 배치하면 합이 18개, 3개가 돼요.',
                        validatePair: (r, b) => {
                            const c1 = r.isSquare && b.isRectangle && !b.isSquare && b.width > b.height;
                            const c2 = b.isSquare && r.isRectangle && !r.isSquare && r.width > r.height;
                            if (!c1 && !c2) return { ok: false, msg: '정사각형 하나와 가로가 세로보다 긴 직사각형 하나를 만들어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 18 || r.interiorCount + b.interiorCount !== 3) {
                                return { ok: false, msg: '닿는 핀 모두 18개, 안에 있는 핀 모두 3개 조건을 맞춰 보세요.' };
                            }
                            return { ok: true };
                        }
                    },
                    {
                        id: 10,
                        condition: '빨간 도형은 꼭짓점 6개 중 1개가 들어가게 만들고, 파란 도형은 정사각형으로 만드세요. 닿는 핀은 모두 20개, 안에 있는 핀은 모두 4개입니다.',
                        hint: '빨강은 ㄱ자 오목 육각형(닿는 12, 안 3), 파랑은 2×2 정사각형(닿는 8, 안 1)으로 만들어 보세요.',
                        validatePair: (r, b) => {
                            if (r.vertexCount !== 6 || r.concaveCount !== 1) return { ok: false, msg: '빨간 도형은 꼭짓점 6개 중 1개가 들어간 모양이어야 해요.' };
                            if (!b.isSquare) return { ok: false, msg: '파란 도형은 정사각형이어야 해요.' };
                            if (r.boundaryCount + b.boundaryCount !== 20 || r.interiorCount + b.interiorCount !== 4) {
                                return { ok: false, msg: '닿는 핀 모두 20개, 안에 있는 핀 모두 4개 조건을 확인해 보세요.' };
                            }
                            return { ok: true };
                        }
                    },
                    {
                        id: 11,
                        condition: '빨간 도형은 오각형, 파란 도형은 직각삼각형을 만드세요. 두 도형 모두 닿는 핀이 6개, 안에 있는 핀이 1개여야 합니다.',
                        hint: '빨강은 닿는 핀 6·안쪽 핀 1인 오각형, 파랑은 (4,0)-(7,0)-(4,2)처럼 밑변 3·높이 2인 직각삼각형을 만들어 보세요.',
                        validatePair: (r, b) => {
                            if (r.vertexCount !== 5 || r.boundaryCount !== 6 || r.interiorCount !== 1) {
                                return { ok: false, msg: '빨간 도형은 닿는 핀 6개, 안에 핀 1개인 오각형이어야 해요.' };
                            }
                            if (!b.isRightTriangle || b.boundaryCount !== 6 || b.interiorCount !== 1) {
                                return { ok: false, msg: '파란 도형은 닿는 핀 6개, 안에 핀 1개인 직각삼각형이어야 해요.' };
                            }
                            return { ok: true };
                        }
                    },
                    {
                        id: 12,
                        condition: '두 도형 모두 꼭짓점이 6개이고 그중 1개가 들어간 모양으로 만드세요. 닿는 핀은 모두 24개입니다. 빨간 도형의 안에는 핀이 3개 있고 파란 도형의 안에는 핀이 없어야 합니다.',
                        hint: '빨강은 3×3에서 1×1을 뺀 ㄱ자(닿는 12, 안 3), 파랑은 폭이 1칸인 얇은 ㄱ자(닿는 12, 안 0)로 만들어 보세요!',
                        validatePair: (r, b) => {
                            if (r.vertexCount !== 6 || r.concaveCount !== 1 || b.vertexCount !== 6 || b.concaveCount !== 1) {
                                return { ok: false, msg: '두 도형 모두 꼭짓점 6개 중 1개가 들어간 모양이어야 해요.' };
                            }
                            if (r.boundaryCount + b.boundaryCount !== 24) {
                                return { ok: false, msg: `닿는 핀의 합이 ${r.boundaryCount + b.boundaryCount}개예요. 모두 24개가 되게 하세요.` };
                            }
                            if (r.interiorCount !== 3 || b.interiorCount !== 0) {
                                return { ok: false, msg: `빨간 도형 안에는 핀 3개(현재 ${r.interiorCount}개), 파란 도형 안에는 0개(현재 ${b.interiorCount}개)여야 해요.` };
                            }
                            return { ok: true };
                        }
                    }
                ]
            }
        ],
        mirror: [
            {
                level: 1, title: '1단계', desc: '가운데 세로선을 따라 접었을 때 겹치는 칸 색칠하기 (8×6)', ruleBadge: '세로축 대칭 (12문항)',
                problems: [
                    { cols: 8, rows: 6, color: '#93C5FD', border: '#2563EB', isExample: true, folds: [{ type: 'v', pos: 4, label: '①' }], given: [[3,1],[2,2],[3,2],[1,3],[2,3],[3,3],[0,4],[1,4],[2,4],[3,4]] },
                    { cols: 8, rows: 6, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[2,1],[3,1],[1,2],[2,2],[3,2],[2,3],[3,3],[1,4],[2,4],[3,4],[2,5],[3,5]] },
                    { cols: 8, rows: 6, color: '#67E8F9', border: '#0891B2', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[3,1],[2,2],[3,2],[1,3],[3,3],[0,4],[1,4],[2,4],[3,4],[1,5],[2,5],[3,5]] },
                    { cols: 8, rows: 6, color: '#FCD34D', border: '#D97706', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[3,0],[2,1],[3,1],[1,2],[2,2],[3,2],[0,3],[1,3],[2,3],[3,3],[1,4],[2,4],[3,4],[0,5],[1,5]] },
                    { cols: 8, rows: 6, color: '#D8B4FE', border: '#9333EA', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[3,1],[1,2],[2,2],[3,2],[2,3],[3,3],[3,4],[0,5],[1,5],[2,5],[3,5]] },
                    { cols: 8, rows: 6, color: '#FDBA74', border: '#EA580C', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[3,0],[2,1],[3,1],[1,2],[2,2],[2,3],[3,3],[1,4],[2,4],[3,4],[0,5],[1,5],[2,5],[3,5]] },
                    { cols: 8, rows: 6, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[3,0],[0,1],[1,1],[2,1],[3,1],[1,2],[2,2],[2,3],[3,3],[1,4],[2,4],[3,4],[0,5],[1,5],[2,5],[3,5]] },
                    { cols: 8, rows: 6, color: '#93C5FD', border: '#2563EB', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[5,0],[4,1],[5,1],[6,1],[5,2],[5,3],[6,3],[4,4],[5,4],[6,4],[7,4],[5,5],[6,5]] },
                    { cols: 8, rows: 6, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[4,0],[5,0],[4,1],[5,1],[6,1],[4,2],[5,2],[4,3],[4,4],[5,4],[6,4],[4,5],[5,5],[6,5],[7,5]] },
                    { cols: 8, rows: 6, color: '#67E8F9', border: '#0891B2', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[4,0],[5,0],[6,0],[4,1],[5,1],[5,2],[6,2],[7,2],[4,3],[5,3],[6,3],[5,4],[4,5],[5,5]] },
                    { cols: 8, rows: 6, color: '#FDBA74', border: '#D97706', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[5,1],[6,1],[6,2],[7,2],[4,3],[6,3],[4,4],[5,4],[6,4],[7,4]] },
                    { cols: 8, rows: 6, color: '#CBD5E1', border: '#475569', folds: [{ type: 'v', pos: 4, label: '①' }], given: [[4,1],[5,1],[5,2],[6,2],[6,3],[7,3],[6,4],[5,5],[6,5]] }
                ]
            },
            {
                level: 2, title: '2단계', desc: '번호 순서(① 가로 → ② 세로 → ③ 세로)대로 연속 접기 (16×8)', ruleBadge: '연속 접기 (12문항)',
                problems: [
                    // 1~4번: 고정 세로축(pos: 3) 기초
                    { cols: 16, rows: 8, color: '#F0ABFC', border: '#C026D3', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 3, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[2,2],[1,3],[2,3]] },
                    { cols: 16, rows: 8, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 3, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[1,2],[2,2],[1,3]] },
                    { cols: 16, rows: 8, color: '#FCD34D', border: '#D97706', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 3, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[1,2],[1,3]] },
                    { cols: 16, rows: 8, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 3, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[1,1],[0,2],[2,2],[1,3]] },
                    // 5~7번: 좌측 확장 축(pos: 4) 중급
                    { cols: 16, rows: 8, color: '#D8B4FE', border: '#9333EA', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 4, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[1,1],[1,2],[2,2],[3,2],[3,3]] },
                    { cols: 16, rows: 8, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 4, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[2,1],[1,2],[2,2],[3,2],[1,3]] },
                    { cols: 16, rows: 8, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 4, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[2,1],[1,2],[3,3]] },
                    // 8~12번: 우측 기준 축(pos: 12) 심화
                    { cols: 16, rows: 8, color: '#F0ABFC', border: '#C026D3', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 12, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[12,1],[13,1],[14,2],[12,3],[14,3]] },
                    { cols: 16, rows: 8, color: '#D8B4FE', border: '#9333EA', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 12, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[13,0],[12,1],[13,2],[15,2],[12,3],[14,3]] },
                    { cols: 16, rows: 8, color: '#67E8F9', border: '#0891B2', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 12, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[14,1],[13,2],[14,2],[12,3],[14,3]] },
                    { cols: 16, rows: 8, color: '#FCD34D', border: '#D97706', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 12, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[12,1],[14,1],[12,2],[12,3],[13,3],[14,3]] },
                    { cols: 16, rows: 8, color: '#93C5FD', border: '#2563EB', folds: [{ type: 'h', pos: 4, label: '①' }, { type: 'v', pos: 12, label: '②' }, { type: 'v', pos: 8, label: '③' }], given: [[12,1],[14,1],[13,2],[14,3]] }
                ]
            },
            {
                level: 3, title: '3단계', desc: '대각선을 따라 접었을 때 겹치는 칸 색칠하기 (8×8)', ruleBadge: '대각선 대칭 기초 (12문항)',
                problems: [
                    { cols: 8, rows: 8, color: '#FCD34D', border: '#D97706', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[1,0],[2,0],[0,1],[2,1],[3,1],[2,2],[1,3],[2,3],[1,4]] },
                    { cols: 8, rows: 8, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[0,0],[0,1],[1,1],[2,1],[3,1],[1,2],[0,3],[1,3],[0,4]] },
                    { cols: 8, rows: 8, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[5,3],[5,4],[4,5],[5,5],[6,5],[6,6],[5,7],[7,7]] },
                    { cols: 8, rows: 8, color: '#93C5FD', border: '#2563EB', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[6,3],[7,3],[6,4],[7,5],[4,6],[5,6],[6,6],[5,7]] },
                    { cols: 8, rows: 8, color: '#D8B4FE', border: '#9333EA', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[0,3],[1,3],[1,4],[0,5],[2,5],[4,5],[1,6],[3,6],[1,7]] },
                    { cols: 8, rows: 8, color: '#6EE7B7', border: '#059669', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[1,2],[0,3],[0,4],[1,4],[1,5],[3,5],[1,6],[2,6],[3,6],[2,7]] },
                    { cols: 8, rows: 8, color: '#FDBA74', border: '#EA580C', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[3,0],[5,0],[3,1],[4,1],[5,1],[6,1],[6,2],[5,3],[6,4],[7,4]] },
                    { cols: 8, rows: 8, color: '#F0ABFC', border: '#C026D3', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[5,0],[6,0],[7,0],[5,1],[4,2],[5,2],[5,3],[6,3],[5,4]] },
                    { cols: 8, rows: 8, color: '#A5B4FC', border: '#4F46E5', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[4,0],[4,1],[6,1],[7,1],[4,2],[5,2],[6,2],[6,3]] },
                    { cols: 8, rows: 8, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[6,0],[7,0],[4,1],[6,1],[5,2],[6,2],[5,3],[7,3],[5,4],[6,4]] },
                    { cols: 8, rows: 8, color: '#FDE047', border: '#CA8A04', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[0,0],[1,0],[1,1],[3,1],[1,2],[2,2],[0,3],[2,3],[1,4],[2,4]] },
                    { cols: 8, rows: 8, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[1,0],[1,1],[3,1],[4,1],[1,2],[2,2],[3,2],[3,3]] }
                ]
            },
            {
                level: 4, title: '4단계 (심화 · 빅퍼즐)', desc: '대각선 대칭 심화(8×8)와 대형 그림 대칭 완성하기(12×12 · 16×16)', ruleBadge: '대각선 심화 · 빅퍼즐 (12문항)',
                problems: [
                    { cols: 8, rows: 8, color: '#F0ABFC', border: '#C026D3', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[6,3],[5,4],[4,5],[5,5],[5,6],[7,6],[4,7],[6,7]] },
                    { cols: 8, rows: 8, color: '#86EFAC', border: '#16A34A', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[3,0],[0,1],[1,1],[2,1],[1,2],[0,3],[1,3],[1,4],[2,4]] },
                    { cols: 8, rows: 8, color: '#FCD34D', border: '#D97706', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[3,0],[0,1],[1,1],[2,1],[0,2],[1,3],[2,3],[1,4],[0,5]] },
                    { cols: 8, rows: 8, color: '#93C5FD', border: '#2563EB', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[6,3],[5,4],[6,4],[7,4],[4,5],[6,5],[3,6],[6,6],[7,6],[4,7]] },
                    { cols: 8, rows: 8, color: '#FDBA74', border: '#EA580C', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[0,3],[1,3],[2,3],[1,4],[1,5],[2,5],[0,6],[1,7]] },
                    { cols: 8, rows: 8, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[1,3],[0,4],[1,4],[2,5],[1,6],[4,6],[1,7],[2,7],[3,7],[4,7]] },
                    { cols: 8, rows: 8, color: '#93C5FD', border: '#2563EB', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[4,0],[7,0],[5,1],[6,1],[4,2],[5,2],[6,3],[6,4]] },
                    { cols: 8, rows: 8, color: '#67E8F9', border: '#0891B2', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[6,0],[4,1],[6,1],[3,2],[4,2],[5,2],[5,3],[6,3],[7,4],[6,5]] },
                    { cols: 8, rows: 8, color: '#FDBA74', border: '#D97706', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[6,3],[5,4],[7,4],[5,5],[6,5],[7,6],[5,7],[6,7]] },
                    { cols: 8, rows: 8, color: '#D8B4FE', border: '#9333EA', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[4,4],[5,4],[6,4],[3,5],[4,5],[3,6],[5,6],[3,7],[6,7]] },
                    { label: '🐶 빅 퍼즐 1 (12×12)', cols: 12, rows: 12, color: '#FDA4AF', border: '#E11D48', folds: [{ type: 'diag_tl_br', label: '①' }], given: [[1,4],[3,4],[2,5],[0,6],[2,6],[4,6],[1,7],[2,7],[3,7],[1,8],[2,8],[3,8],[6,8],[1,9],[3,9],[7,9],[0,10],[1,10],[2,10],[3,10],[4,10],[5,10],[6,10]] },
                    { label: '🌀 빅 퍼즐 2 (16×16)', cols: 16, rows: 16, color: '#93C5FD', border: '#2563EB', folds: [{ type: 'diag_bl_tr', label: '①' }], given: [[4,1],[5,1],[3,2],[4,2],[5,2],[2,3],[3,3],[4,3],[5,3],[3,4],[4,4],[5,4],[6,4],[2,5],[3,5],[4,5],[5,5],[6,5],[7,5],[3,6],[4,6],[5,6],[6,6],[4,7],[5,7],[6,7],[7,7],[5,8],[6,8],[4,9],[5,9]] }
                ]
            }
        ],
        rotate: [
            {
                level: 1, title: '1단계', mode: 'cells',
                desc: '6×6 격자의 색칠된 모양을 화살표 방향과 각도만큼 돌려 오른쪽 격자에 색칠하세요',
                ruleBadge: '색칠 칸 돌리기 (12문항)',
                problems: [
                    { N: 6, dir: 'cw', deg: 90, color: '#3B82F6', border: '#1D4ED8', label: 'F자 모양', given: [[1,1],[2,1],[3,1],[4,1],[2,2],[2,3],[3,3],[2,4]] },
                    { N: 6, dir: 'ccw', deg: 90, color: '#2A9D8F', border: '#134E4A', label: '잠자리 모양', given: [[1,1],[2,2],[3,2],[2,3],[4,3],[2,4]] },
                    { N: 6, dir: 'cw', deg: 180, color: '#65A30D', border: '#365314', label: 'ㄹ자 모양', given: [[1,1],[2,1],[3,1],[2,2],[3,2],[4,2],[2,3],[2,4],[3,4]] },
                    { N: 6, dir: 'ccw', deg: 90, color: '#DC2626', border: '#7F1D1D', label: '갈고리 모양', given: [[4,1],[1,2],[2,2],[4,2],[2,3],[3,3],[4,4]] },
                    { N: 6, dir: 'cw', deg: 90, color: '#93C5FD', border: '#2563EB', label: '격자 무늬', given: [[2,1],[4,1],[1,2],[2,2],[3,2],[2,3],[4,3],[1,4],[3,4]] },
                    { N: 6, dir: 'ccw', deg: 90, color: '#A3E635', border: '#3F6212', label: '꽃잎 모양', given: [[2,1],[4,1],[1,2],[3,2],[1,3],[2,3],[4,3],[2,4],[3,4]] },
                    { N: 6, dir: 'cw', deg: 90, color: '#F59E0B', border: '#92400E', label: '화살촉 모양', given: [[3,1],[4,1],[1,2],[2,2],[3,2],[2,3],[2,4],[3,4]] },
                    { N: 6, dir: 'ccw', deg: 90, color: '#92400E', border: '#451A03', label: '새 모양', given: [[1,1],[4,1],[2,2],[4,2],[2,3],[3,3],[1,4]] },
                    { N: 6, dir: 'cw', deg: 180, color: '#8B5CF6', border: '#4C1D95', label: '열쇠 모양', given: [[1,1],[2,1],[1,2],[2,2],[2,3],[3,3],[4,3],[4,4]] },
                    { N: 6, dir: 'cw', deg: 90, color: '#0EA5E9', border: '#0369A1', label: '돛단배 모양', given: [[2,1],[2,2],[3,2],[2,3],[3,3],[4,3],[1,4],[2,4],[3,4]] },
                    { N: 6, dir: 'ccw', deg: 90, color: '#EC4899', border: '#831843', label: '풍차 날개', given: [[2,1],[3,1],[1,2],[4,2],[1,3],[4,3],[2,4],[3,4]] },
                    { N: 6, dir: 'cw', deg: 180, color: '#14B8A6', border: '#115E59', label: '달팽이 껍질', given: [[1,1],[2,1],[3,1],[4,1],[4,2],[4,3],[2,3],[2,4],[3,4]] }
                ]
            },
            {
                level: 2, title: '2단계', mode: 'polySingle',
                desc: '6×6 모눈 위 다각형을 화살표 방향과 각도만큼 돌려 오른쪽 모눈의 격자점을 이어 그리세요',
                ruleBadge: '다각형 선분 돌리기 (12문항)',
                problems: [
                    { N: 6, dir: 'cw', deg: 90, label: '직각삼각형', verts: [[2,1],[2,4],[4,4]] },
                    { N: 6, dir: 'ccw', deg: 90, label: '사다리꼴', verts: [[2,1],[3,1],[4,4],[1,4]] },
                    { N: 6, dir: 'cw', deg: 180, label: '깃발 모양', verts: [[2,1],[4,2],[2,3],[2,5]] },
                    { N: 6, dir: 'ccw', deg: 90, label: 'ㄴ자 블록', verts: [[2,1],[3,1],[3,3],[4,3],[4,4],[2,4]] },
                    { N: 6, dir: 'cw', deg: 90, label: '화살표 집', verts: [[2,1],[3,2],[3,3],[4,3],[4,4],[3,4],[3,5],[2,5],[2,3],[1,3],[2,2]] },
                    { N: 6, dir: 'ccw', deg: 90, label: '나팔 모양', verts: [[3,1],[4,2],[5,2],[5,3],[4,4],[3,3],[2,3],[2,5],[1,5],[1,2],[3,2]] },
                    { N: 6, dir: 'cw', deg: 180, label: '번개 톱니', verts: [[4,1],[5,2],[5,4],[3,4],[3,5],[2,5],[1,4],[2,4],[2,2],[3,2],[3,3],[4,2]] },
                    { N: 6, dir: 'ccw', deg: 180, label: '왕관 탑', verts: [[3,1],[3,2],[4,2],[3,3],[4,3],[4,4],[3,4],[3,5],[2,5],[2,3],[1,2],[2,2]] },
                    { N: 6, dir: 'cw', deg: 90, label: '리본 모양', verts: [[1,1],[3,2],[5,1],[5,5],[3,4],[1,5]] },
                    { N: 6, dir: 'ccw', deg: 90, label: '성벽 망루', verts: [[1,1],[2,1],[2,2],[4,2],[4,1],[5,1],[5,4],[1,4]] },
                    { N: 6, dir: 'cw', deg: 180, label: '로켓 우주선', verts: [[3,1],[4,2],[4,4],[5,5],[3,4],[1,5],[2,4],[2,2]] },
                    { N: 6, dir: 'ccw', deg: 90, label: '별빛 보석', verts: [[3,1],[4,2],[5,3],[4,4],[3,5],[2,4],[1,3],[2,2]] }
                ]
            },
            {
                level: 3, title: '3단계', mode: 'polyChain',
                desc: '원래 모양에서 출발해 ① 시계 90° → ② 시계 180° → ③ 시계 270° 세 격자판을 차례로 완성하세요',
                ruleBadge: '연속 3단계 돌리기 (4문항)',
                problems: [
                    { N: 6, label: '별 모양', verts: [[3,1],[4,2],[5,2],[4,3],[4,4],[3,3],[1,5],[2,3],[1,2]] },
                    { N: 6, label: '번개 화살표', verts: [[1,1],[2,1],[3,2],[3,3],[4,4],[1,5],[2,4],[1,3],[2,2]] },
                    { N: 6, label: '돛단배', verts: [[3,1],[5,3],[3,3],[3,4],[5,4],[4,5],[1,5],[1,4],[3,4]] },
                    { N: 6, label: '열쇠 모양', verts: [[1,1],[3,1],[3,2],[5,2],[5,4],[4,4],[4,3],[3,3],[3,4],[1,4]] }
                ]
            },
            {
                level: 4, title: '4단계', mode: 'polyCenter',
                desc: '큰 모눈 한가운데 회전의 중심(●)을 기준으로 지정된 각도와 방향만큼 돌린 모양을 그리세요',
                ruleBadge: '중심점 기준 돌리기 (12문항)',
                problems: [
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'cw', deg: 180, label: '180° · 집과 나무', verts: [[6,6],[9,6],[10,7],[10,10],[8,10],[8,8],[7,8],[7,10],[6,10],[6,9],[5,8],[6,7]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'cw', deg: 180, label: '180° · 왕관 성곽', verts: [[6,6],[7,7],[8,6],[9,7],[10,6],[10,10],[6,10]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'ccw', deg: 90, label: '반시계 90° · 화살표', verts: [[7,6],[9,6],[9,9],[10,9],[8,11],[6,9],[7,9]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'ccw', deg: 90, label: '반시계 90° · 고양이', verts: [[6,6],[7,7],[9,7],[10,6],[10,10],[6,10]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'cw', deg: 90, label: '시계 90° · 풍차 날개', verts: [[7,7],[9,7],[10,8],[9,8],[9,10],[10,11],[8,11],[8,10],[6,10],[6,8],[7,9]] },
                    { cols: 14, rows: 14, cx: 7, cy: 7, dir: 'ccw', deg: 90, label: '반시계 90° · 꽃봉오리', verts: [[8,8],[10,8],[10,9],[9,9],[9,10],[11,10],[11,11],[9,11],[9,12],[10,12],[10,13],[8,13],[8,11],[7,11],[7,10],[8,10]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'cw', deg: 90, label: '시계 90° · 돛단배', verts: [[8,6],[10,9],[8,9],[8,10],[11,10],[10,11],[6,11],[6,10],[8,10]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'ccw', deg: 90, label: '반시계 90° · 로켓', verts: [[8,7],[9,8],[9,10],[10,11],[8,10],[6,11],[7,10],[7,8]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'cw', deg: 180, label: '180° · 깃발과 성', verts: [[7,6],[10,7],[7,8],[7,9],[10,9],[10,11],[6,11],[6,6]] },
                    { cols: 12, rows: 12, cx: 6, cy: 6, dir: 'cw', deg: 90, label: '시계 90° · 열쇠', verts: [[6,7],[8,7],[8,8],[11,8],[11,10],[10,10],[10,9],[9,9],[9,10],[8,10],[8,9],[6,9]] },
                    { cols: 14, rows: 14, cx: 7, cy: 7, dir: 'ccw', deg: 90, label: '반시계 90° · 나비 날개', verts: [[8,8],[10,7],[12,8],[11,10],[12,12],[10,13],[8,12],[9,10]] },
                    { cols: 14, rows: 14, cx: 7, cy: 7, dir: 'cw', deg: 180, label: '180° · 왕관 방패', verts: [[8,8],[9,9],[10,8],[11,9],[12,8],[12,11],[10,13],[8,11]] }
                ]
            }
        ],
        congruent: [
            {
                level: 1,
                title: '1단계',
                activityName: '합동 조각 찾기',
                guide: '돌리거나 뒤집었을 때 기준 도형과 완전히 겹쳐지는 합동 조각을 고르세요.',
                problems: [
                    () => ({
                        id: 1, type: 'choice_svg',
                        condition: '왼쪽 [기준] 직각삼각형과 모양과 크기가 같아 완전히 겹쳐지는 도형을 고르세요.',
                        hint: '밑변의 칸 수(3칸)와 높이의 칸 수(2칸)가 모두 같은 직각삼각형을 찾아보세요.',
                        refPoly: { kind: 'poly', pts: [[1,1],[4,1],[4,3]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[1,1],[5,1],[5,3]] },
                            { label: '②', kind: 'poly', pts: [[1,1],[4,1],[4,3]] },
                            { label: '③', kind: 'poly', pts: [[1,1],[4,1],[3,3]] },
                            { label: '④', kind: 'poly', pts: [[1,1],[3,1],[3,2]] }
                        ],
                        answer: [1],
                        explanation: '밑변이 3칸, 높이가 2칸인 직각삼각형은 ②번입니다.'
                    }),
                    () => ({
                        id: 2, type: 'choice_svg',
                        condition: '[기준] 직사각형을 시계 방향으로 90도 돌렸을 때 완전히 겹쳐지는 도형을 찾으세요.',
                        hint: '가로 4칸, 세로 2칸인 직사각형을 90도 세우면 세로 4칸, 가로 2칸이 됩니다.',
                        refPoly: { kind: 'poly', pts: [[1,1],[5,1],[5,3],[1,3]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[1,1],[4,1],[4,3],[1,3]] },
                            { label: '②', kind: 'poly', pts: [[1,1],[3,1],[3,5],[1,5]] },
                            { label: '③', kind: 'poly', pts: [[1,1],[5,1],[5,4],[1,4]] }
                        ],
                        answer: [1],
                        explanation: '가로 4칸, 세로 2칸 직사각형을 90도 돌리면 가로 2칸, 세로 4칸인 ②번과 완전히 겹칩니다.'
                    }),
                    () => ({
                        id: 3, type: 'choice_svg',
                        condition: '[기준] 등변사다리꼴을 180도(거꾸로) 돌렸을 때 합동이 되는 도형을 고르세요.',
                        hint: '윗변 2칸, 아랫변 4칸이 거꾸로 뒤집히면 윗변 4칸, 아랫변 2칸이 됩니다.',
                        refPoly: { kind: 'poly', pts: [[2,1],[4,1],[5,3],[1,3]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[1,1],[5,1],[4,3],[2,3]] },
                            { label: '②', kind: 'poly', pts: [[1,1],[5,1],[4,4],[2,4]] },
                            { label: '③', kind: 'poly', pts: [[1,1],[4,1],[3,3],[2,3]] }
                        ],
                        answer: [0],
                        explanation: '높이 2칸을 유지하면서 윗변과 아랫변의 길이가 뒤바뀐 ①번이 180도 회전한 합동 도형입니다.'
                    }),
                    () => ({
                        id: 4, type: 'choice_svg',
                        condition: '[기준] 직각삼각형을 오른쪽으로 뒤집었을 때 완전히 겹쳐지는 도형을 고르세요.',
                        hint: '직각이 왼쪽 아래에서 오른쪽 아래로 이동하며 밑변 3칸, 높이 4칸은 그대로입니다.',
                        refPoly: { kind: 'poly', pts: [[1,0],[1,4],[4,4]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[4,0],[1,4],[4,4]] },
                            { label: '②', kind: 'poly', pts: [[4,1],[1,4],[4,4]] },
                            { label: '③', kind: 'poly', pts: [[1,0],[4,0],[4,4]] }
                        ],
                        answer: [0],
                        explanation: '좌우로 뒤집으면 직각이 오른쪽 아래에 오고 밑변 3칸, 높이 4칸인 ①번과 포개집니다.'
                    }),
                    () => ({
                        id: 5, type: 'choice_svg', multi: true,
                        condition: '[기준] 도형과 모양과 크기가 같아 합동인 도형을 모두 선택하세요.',
                        hint: '정사각형 3개가 ㄱ자로 꺾여 있는 조각을 돌리거나 뒤집어 보세요.',
                        refPoly: { kind: 'cells', cells: [[0,0],[1,0],[1,1]] },
                        options: [
                            { label: '(가)', kind: 'cells', cells: [[0,0],[0,1],[0,2]] },
                            { label: '(나)', kind: 'cells', cells: rotPoly([[0,0],[1,0],[1,1]], 1) },
                            { label: '(다)', kind: 'cells', cells: flipPoly([[0,0],[1,0],[1,1]]) },
                            { label: '(라)', kind: 'cells', cells: [[0,0],[1,0],[1,1],[1,2]] }
                        ],
                        answer: [1, 2],
                        explanation: '(나)는 90도 돌린 모양, (다)는 좌우로 뒤집은 모양이므로 모두 합동입니다.'
                    }),
                    () => ({
                        id: 6, type: 'choice_svg', multi: true,
                        condition: '[기준] Z자 조각을 돌리거나 뒤집어서 완전히 겹칠 수 있는 도형을 모두 고르세요.',
                        hint: 'Z자를 뒤집으면 S자가 되고, 90도 돌리면 세워진 모양이 됩니다.',
                        refPoly: { kind: 'cells', cells: [[0,0],[0,1],[1,1],[1,2]] },
                        options: [
                            { label: '(가)', kind: 'cells', cells: flipPoly([[0,0],[0,1],[1,1],[1,2]]) },
                            { label: '(나)', kind: 'cells', cells: rotPoly([[0,0],[0,1],[1,1],[1,2]], 1) },
                            { label: '(다)', kind: 'cells', cells: [[0,1],[1,0],[1,1],[1,2]] }
                        ],
                        answer: [0, 1],
                        explanation: '(가)는 뒤집은 모양, (나)는 90도 회전한 모양이므로 모두 합동입니다.'
                    }),
                    () => ({
                        id: 7, type: 'choice_svg',
                        condition: '다음 중 [기준] 삼각형과 합동이 아닌 것을 하나 찾으세요.',
                        hint: '밑변과 높이가 같더라도 모양이 다르면 합동이 아닙니다.',
                        refPoly: { kind: 'poly', pts: [[2,1],[5,4],[1,4]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[4,1],[5,4],[1,4]] },
                            { label: '②', kind: 'poly', pts: [[1,1],[5,4],[1,4]] },
                            { label: '③', kind: 'poly', pts: [[1,1],[5,1],[4,4]] }
                        ],
                        answer: [1],
                        explanation: '②번은 밑변 4칸, 높이 3칸이지만 직각삼각형이므로 기준 예각삼각형과 겹쳐지지 않습니다.'
                    }),
                    () => ({
                        id: 8, type: 'choice_text',
                        condition: '네 변의 길이가 모두 4cm인 정사각형 [가]와, 네 변의 길이가 모두 4cm이지만 한 각이 60도인 마름모 [나]는 합동이 아닙니다. 그 이유로 알맞은 것은?',
                        hint: '합동이 되려면 대응변의 길이와 대응각의 크기가 모두 같아야 합니다.',
                        choices: [
                            '① 변의 개수가 서로 다르기 때문입니다.',
                            '② 대응각의 크기가 서로 다르기 때문입니다.',
                            '③ 둘레의 길이가 서로 다르기 때문입니다.'
                        ],
                        answer: [1],
                        explanation: '네 변의 길이가 모두 같아도 각의 크기(90도와 60도·120도)가 다르면 완전히 포개어지지 않으므로 합동이 아닙니다.'
                    }),
                    () => ({
                        id: 9, type: 'choice_text',
                        condition: '세 각의 크기가 모두 60도이고 한 변이 3cm인 정삼각형 [가]와, 세 각의 크기가 모두 60도이고 한 변이 5cm인 정삼각형 [나]가 합동이 아닌 이유는?',
                        hint: '모양은 같지만 크기가 다릅니다.',
                        choices: [
                            '① 대응각의 크기가 다르기 때문입니다.',
                            '② 대응변의 길이가 다르기 때문입니다.',
                            '③ 삼각형의 종류가 다르기 때문입니다.'
                        ],
                        answer: [1],
                        explanation: '모양이 같더라도 대응변의 길이(크기)가 다르면 완전히 겹쳐지지 않으므로 합동이 아닙니다.'
                    }),
                    () => ({
                        id: 10, type: 'choice_svg',
                        condition: '[기준] 비대칭 사다리꼴을 좌우로 뒤집은 뒤 시계 방향으로 90도 돌렸을 때 만들어지는 합동 도형을 고르세요.',
                        hint: '수직인 변의 위치와 윗변(2칸), 아랫변(4칸)의 방향을 추적해 보세요.',
                        refPoly: { kind: 'poly', pts: [[1,1],[3,1],[5,4],[1,4]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[1,1],[4,1],[4,5],[1,3]] },
                            { label: '②', kind: 'poly', pts: [[1,1],[4,1],[4,3],[1,5]] },
                            { label: '③', kind: 'poly', pts: [[1,1],[3,1],[4,5],[1,5]] }
                        ],
                        answer: [0],
                        explanation: '좌우로 뒤집으면 수직변이 오른쪽으로 가고, 시계 방향으로 90도 돌리면 수직변이 아래쪽으로 오는 ①번이 됩니다.'
                    }),
                    () => ({
                        id: 11, type: 'choice_svg',
                        condition: '모눈 위 기울어진 [기준] 삼각형과 변의 길이가 모두 같은 합동 도형을 고르세요.',
                        hint: '각 변이 가로로 몇 칸, 세로로 몇 칸 이동한 대각선인지 세어 보세요.',
                        refPoly: { kind: 'poly', pts: [[1,1],[4,2],[2,4]] },
                        options: [
                            { label: '①', kind: 'poly', pts: [[1,1],[4,2],[3,4]] },
                            { label: '②', kind: 'poly', pts: [[4,1],[3,4],[1,2]] },
                            { label: '③', kind: 'poly', pts: [[1,1],[5,2],[2,4]] }
                        ],
                        answer: [1],
                        explanation: '②번은 기준 삼각형을 시계 방향으로 90도 회전한 모양으로, 세 변의 길이와 각의 크기가 모두 같습니다.'
                    }),
                    () => ({
                        id: 12, type: 'choice_svg', multi: true,
                        condition: '아래 4개의 펜토미노(5칸) 조각 중 서로 합동인 두 조각을 모두 선택하세요.',
                        hint: '돌리거나 뒤집었을 때 5칸의 배치가 정확히 일치하는 두 조각을 찾으세요.',
                        options: [
                            { label: '(가)', kind: 'cells', cells: [[0,1],[1,0],[1,1],[1,2],[2,1]] },
                            { label: '(나)', kind: 'cells', cells: [[0,0],[1,0],[1,1],[2,1],[2,2]] },
                            { label: '(다)', kind: 'cells', cells: rotPoly(flipPoly([[0,0],[1,0],[1,1],[2,1],[2,2]]), 1) },
                            { label: '(라)', kind: 'cells', cells: [[0,0],[0,1],[0,2],[1,1],[2,1]] }
                        ],
                        answer: [1, 2],
                        explanation: '(나)와 (다)는 계단형 W 펜토미노를 뒤집고 회전한 관계로 서로 합동입니다.'
                    })
                ]
            },
            {
                level: 2,
                title: '2단계',
                activityName: '합동 도형 그리기',
                guide: '모눈의 격자점을 순서대로 클릭해 기준 도형과 모양과 크기가 같은 합동 도형을 작도하세요.',
                problems: [
                    () => ({
                        id: 13, type: 'draw_grid',
                        condition: '왼쪽 삼각형과 합동이 되도록 오른쪽 모눈의 꼭짓점을 클릭해 삼각형을 완성하세요.',
                        hint: '밑변의 왼쪽 끝점에서 오른쪽으로 1칸, 위로 3칸 올라간 (2, 1) 점을 연결하세요.',
                        gridSize: 6, refPts: [[1,4],[5,4],[2,1]], initPts: [[1,4],[5,4]],
                        explanation: '밑변 4칸과 높이 3칸이 동일하도록 (2, 1) 위치의 꼭짓점을 연결합니다.'
                    }),
                    () => ({
                        id: 14, type: 'draw_grid',
                        condition: '왼쪽 사다리꼴과 합동인 도형을 오른쪽 모눈에 완성하세요.',
                        hint: '윗변은 2칸, 아랫변은 5칸, 높이는 3칸입니다. (4, 1)과 (5, 4) 점을 차례로 누르세요.',
                        gridSize: 6, refPts: [[2,1],[4,1],[5,4],[0,4]], initPts: [[0,4],[2,1]],
                        explanation: '위쪽 끝에서 오른쪽 2칸, 아래쪽 끝에서 오른쪽 5칸 지점을 찍어 사다리꼴을 완성합니다.'
                    }),
                    () => ({
                        id: 15, type: 'draw_grid',
                        condition: '왼쪽 집 모양 오각형과 모양과 크기가 완전히 같은 합동 도형을 오른쪽에 그리세요.',
                        hint: '바닥 4칸 양 끝에서 위로 2칸씩 올리고, 가운데 지붕 꼭짓점 (3, 1)을 연결하세요.',
                        gridSize: 6, refPts: [[1,5],[5,5],[5,3],[3,1],[1,3]], initPts: [[1,5],[5,5]],
                        explanation: '5개의 꼭짓점을 순서대로 클릭하여 집 모양 오각형을 완성합니다.'
                    }),
                    () => ({
                        id: 16, type: 'draw_grid',
                        condition: '왼쪽 도형을 위아래(상하)로 뒤집었을 때 만들어지는 합동 사다리꼴을 오른쪽에 그리세요.',
                        hint: '윗변과 아랫변의 위치가 서로 바뀌어 위쪽 변이 4칸, 아래쪽 변이 2칸이 됩니다.',
                        gridSize: 6, refPts: [[2,1],[4,1],[5,4],[1,4]], initPts: [[1,1],[5,1]],
                        explanation: '상하 반전되면 위쪽 변이 4칸, 아래쪽 변이 2칸인 합동 사다리꼴이 됩니다.'
                    }),
                    () => ({
                        id: 17, type: 'draw_grid',
                        condition: '왼쪽 화살표 모양 육각형을 좌우로 뒤집은 합동 도형을 오른쪽에 완성하세요.',
                        hint: '오른쪽을 향하던 뾰족한 부분이 왼쪽 (1, 3)을 향하게 됩니다.',
                        gridSize: 6, refPts: [[1,2],[3,2],[3,1],[5,3],[3,5],[3,4],[1,4]], initPts: [[5,2],[5,4]],
                        explanation: '좌우가 반전된 화살표 모양의 7개 꼭짓점을 모두 연결합니다.'
                    }),
                    () => ({
                        id: 18, type: 'draw_grid',
                        condition: '왼쪽 ㄱ자 모양 육각형을 좌우로 뒤집은 합동 도형을 오른쪽에 그리세요.',
                        hint: '왼쪽 수직변이 길고 오른쪽이 꺾여 올라가는 형태로 작도해 보세요.',
                        gridSize: 6, refPts: [[1,1],[5,1],[5,5],[3,5],[3,3],[1,3]], initPts: [[1,1],[5,1]],
                        explanation: '왼쪽 수직변이 길고 오른쪽이 꺾여 올라가는 합동 도형을 작도합니다.'
                    }),
                    () => ({
                        id: 19, type: 'draw_grid',
                        condition: '왼쪽 직각삼각형을 시계 방향으로 90도 돌린 합동 도형을 오른쪽에 완성하세요.',
                        hint: '직각이 왼쪽 아래에서 왼쪽 위로 이동하여 (3, 1) 점을 연결하면 됩니다.',
                        gridSize: 6, refPts: [[1,1],[1,5],[3,5]], initPts: [[1,1],[5,1]],
                        explanation: '가로 4칸, 세로 2칸이며 직각이 왼쪽 위에 있는 합동 삼각형을 그립니다.'
                    }),
                    () => ({
                        id: 20, type: 'draw_grid',
                        condition: '왼쪽 사다리꼴을 시계 반대 방향으로 90도 돌린 합동 도형을 그리세요.',
                        hint: '아랫변(4칸)이 오른쪽 세로변이 되고, 왼쪽 세로변은 2칸이 됩니다.',
                        gridSize: 6, refPts: [[2,1],[4,1],[5,4],[1,4]], initPts: [[4,1],[4,5]],
                        explanation: '오른쪽 세로변이 4칸, 왼쪽 세로변이 2칸인 합동 사다리꼴을 작도합니다.'
                    }),
                    () => ({
                        id: 21, type: 'draw_grid',
                        condition: '왼쪽 연 모양 사각형을 180도 돌렸을 때 만들어지는 합동 도형을 오른쪽에 완성하세요.',
                        hint: '위쪽이 뾰족했던 모양이 아래쪽 (3, 5)가 뾰족한 모양으로 바뀝니다.',
                        gridSize: 6, refPts: [[3,1],[5,2],[3,5],[1,2]], initPts: [[3,5],[1,4]],
                        explanation: '180도 회전하면 아래쪽 꼭짓점이 가장 길게 뻗어 나오는 합동 사각형이 됩니다.'
                    }),
                    () => ({
                        id: 22, type: 'draw_grid',
                        condition: '왼쪽 기울어진 삼각형과 모양과 크기가 완전히 같은 합동 삼각형을 오른쪽에 그리세요.',
                        hint: '각 꼭짓점 사이의 가로·세로 칸 수 차이를 그대로 옮겨 (2, 5) 점을 연결하세요.',
                        gridSize: 6, refPts: [[1,1],[5,2],[2,5]], initPts: [[1,1],[5,2]],
                        explanation: '세 번째 꼭짓점 (2, 5)를 연결하여 합동 삼각형을 완성합니다.'
                    }),
                    () => ({
                        id: 23, type: 'draw_grid',
                        condition: '왼쪽 오각형을 시계 방향으로 90도 돌린 합동 도형을 오른쪽에 그리세요.',
                        hint: '바닥변(4칸)이 왼쪽 세로변(4칸)으로 세워지고 지붕 꼭짓점이 오른쪽 (5, 3)을 향합니다.',
                        gridSize: 6, refPts: [[1,4],[5,4],[5,2],[3,1],[1,2]], initPts: [[1,1],[1,5]],
                        explanation: '90도 회전한 집 모양 오각형의 나머지 꼭짓점들을 연결합니다.'
                    }),
                    () => ({
                        id: 24, type: 'draw_grid',
                        condition: '왼쪽 평행사변형과 합동인 도형을 오른쪽 모눈에 완성하세요.',
                        hint: '마주 보는 두 변이 평행하고 길이가 같도록 (4, 5)와 (1, 4) 점을 연결하세요.',
                        gridSize: 6, refPts: [[2,1],[5,2],[4,5],[1,4]], initPts: [[2,1],[5,2]],
                        explanation: '평행사변형의 나머지 두 꼭짓점 (4, 5), (1, 4)를 연결하여 완성합니다.'
                    })
                ]
            },
            {
                level: 3,
                title: '3단계',
                activityName: '합동 분할 응용 (2~4조각)',
                guide: '도형 안쪽의 회색 점선을 클릭해 모양과 크기가 똑같은 2~4조각으로 나누세요.',
                problems: [
                    () => ({
                        id: 25, type: 'split_grid',
                        condition: '주어진 10칸 도형의 안쪽 점선(경계선)을 클릭해 모양과 크기가 똑같은 2조각으로 나누세요.',
                        hint: '전체 10칸 ÷ 2 = 한 조각당 5칸씩이 되도록 가운데 계단 모양 경계선을 클릭하세요.',
                        rows: 3, cols: 4,
                        activeCells: [[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[1,3],[2,1],[2,2],[2,3]],
                        parts: 2,
                        sampleSolution: ['0,1|1,1', '1,1|1,2', '1,2|2,2'],
                        explanation: '전체 10칸의 절반인 5칸씩 점대칭(180도 회전)이 되도록 경계선을 나누면 두 조각이 완전히 겹칩니다.'
                    }),
                    () => ({
                        id: 26, type: 'split_grid',
                        condition: '계단 모양 12칸 도형의 안쪽 경계선을 클릭해 합동인 2조각으로 나누세요. (뒤집어서 겹쳐도 됩니다.)',
                        hint: '한 조각당 6칸씩이 되도록 좌우 대칭축이나 계단형 경계선을 만들어 보세요.',
                        rows: 3, cols: 5,
                        activeCells: [[0,1],[0,2],[0,3],[1,0],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3],[2,4]],
                        parts: 2,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '1,2|2,2', '2,2|2,3'],
                        explanation: '전체 12칸을 6칸씩 2조각으로 나누면 뒤집었을 때 완전히 겹쳐지는 합동 조각이 됩니다.'
                    }),
                    () => ({
                        id: 27, type: 'split_grid',
                        condition: '가운데 2칸이 비어 있는 18칸 액자 도형을 모눈 선을 따라 똑같은 2조각으로 나누세요.',
                        hint: '전체 18칸 ÷ 2 = 9칸씩입니다. 빈 구멍의 위아래 경계선을 대칭으로 자르세요.',
                        rows: 4, cols: 5,
                        activeCells: [
                            [0,0],[0,1],[0,2],[0,3],[0,4],
                            [1,0],[1,1],[1,3],[1,4],
                            [2,0],[2,1],[2,3],[2,4],
                            [3,0],[3,1],[3,2],[3,3],[3,4]
                        ],
                        parts: 2,
                        sampleSolution: ['0,2|0,3', '0,2|1,2', '2,2|3,2', '3,1|3,2'],
                        explanation: '구멍을 기준으로 위아래 경계선을 엇갈리게 자르면 9칸씩 점대칭 2조각이 됩니다.'
                    }),
                    () => ({
                        id: 28, type: 'split_grid',
                        condition: '가로 5칸, 세로 4칸 직사각형을 합동인 2조각으로 나누되, 각 조각에 ★이 1개씩 들어가도록 나누세요.',
                        hint: '한 조각당 10칸씩이 되면서 두 별 사이를 가르도록 경계선을 클릭하세요.',
                        rows: 4, cols: 5,
                        activeCells: Array.from({length:20}, (_,i)=>[Math.floor(i/5), i%5]),
                        symbols: { '1,1': '★', '1,3': '★' },
                        parts: 2,
                        sampleSolution: ['0,2|0,3', '1,2|1,3', '1,2|2,2', '2,1|2,2', '3,1|3,2'],
                        explanation: '정중앙을 지나면서 두 별을 서로 다른 구역으로 분리하는 점대칭 계단 선을 긋습니다.'
                    }),
                    () => ({
                        id: 29, type: 'split_grid',
                        condition: '정사각형(16칸)을 합동인 2조각으로 나누되, 각 조각마다 ★ 1개와 ● 1개가 모두 들어가도록 나누세요.',
                        hint: '한 조각당 8칸씩이면서 ★과 ●가 한 쌍씩 묶이도록 경계선을 만드세요.',
                        rows: 4, cols: 4,
                        activeCells: Array.from({length:16}, (_,i)=>[Math.floor(i/4), i%4]),
                        symbols: { '0,1': '★', '1,2': '●', '2,1': '●', '3,2': '★' },
                        parts: 2,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '2,1|2,2', '3,1|3,2'],
                        explanation: '세로 정중앙선으로 8칸씩 나누면 각 조각에 ★ 1개와 ● 1개가 정확히 포함됩니다.'
                    }),
                    () => ({
                        id: 30, type: 'split_grid',
                        condition: '양 끝에 1칸씩 튀어나온 14칸 도형을 모양과 크기가 같은 2조각으로 나누세요.',
                        hint: '전체 14칸 ÷ 2 = 7칸씩이 되도록 정중앙 계단 선을 클릭하세요.',
                        rows: 3, cols: 5,
                        activeCells: [
                            [0,0],[0,1],[0,2],[0,3],
                            [1,0],[1,1],[1,2],[1,3],[1,4],
                            [2,1],[2,2],[2,3],[2,4]
                        ].slice(0,12).concat([[2,3],[2,4]]),
                        parts: 2,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '1,2|2,2', '2,2|2,3'],
                        explanation: '전체 14칸을 7칸씩 2조각으로 점대칭 분할하면 180도 돌렸을 때 완전히 겹칩니다.'
                    }),
                    () => ({
                        id: 31, type: 'split_grid',
                        condition: '큰 ㄱ자 도형(12칸)의 안쪽 선을 클릭해 모양과 크기가 똑같은 3조각으로 나누세요.',
                        hint: '전체 12칸 ÷ 3조각 = 한 조각당 4칸(2×2 정사각형)씩 나눕니다.',
                        rows: 4, cols: 4,
                        activeCells: [
                            [0,0],[0,1],[1,0],[1,1],
                            [2,0],[2,1],[2,2],[2,3],
                            [3,0],[3,1],[3,2],[3,3]
                        ],
                        parts: 3,
                        sampleSolution: ['1,0|2,0', '1,1|2,1', '2,1|2,2', '3,1|3,2'],
                        explanation: '2×2 정사각형 3개로 분할하면 모양과 크기가 모두 같은 3조각이 됩니다.'
                    }),
                    () => ({
                        id: 32, type: 'split_grid',
                        condition: '3층 계단 모양 12칸 도형을 모양과 크기가 똑같은 3조각으로 나누세요.',
                        hint: '12칸 ÷ 3조각 = 4칸씩입니다. 4칸짜리 L자 모양 3개로 엇갈려 나누어 보세요.',
                        rows: 3, cols: 5,
                        activeCells: [
                            [0,0],[0,1],[0,2],
                            [1,0],[1,1],[1,2],[1,3],
                            [2,0],[2,1],[2,2],[2,3],[2,4]
                        ],
                        parts: 3,
                        sampleSolution: ['0,0|0,1', '1,0|1,1', '1,1|2,1', '2,1|2,2', '0,2|1,2', '1,2|1,3', '1,3|2,3', '2,3|2,4'],
                        explanation: '4칸짜리 꺾인 L자 테트로미노 3개로 맞물리게 나누면 모두 합동이 됩니다.'
                    }),
                    () => ({
                        id: 33, type: 'split_grid',
                        condition: '가로 4칸, 세로 3칸 직사각형을 모눈 선을 따라 합동인 4조각으로 나누세요.',
                        hint: '12칸 ÷ 4조각 = 3칸씩입니다. 3칸짜리 ㄱ자 4개로 맞물려 나누어 보세요.',
                        rows: 3, cols: 4,
                        activeCells: Array.from({length:12}, (_,i)=>[Math.floor(i/4), i%4]),
                        parts: 4,
                        sampleSolution: ['0,0|1,0', '1,0|1,1', '0,1|0,2', '0,2|1,2', '1,1|2,1', '2,1|2,2', '1,2|1,3', '1,3|2,3'],
                        explanation: '3칸짜리 ㄱ자 트리오미노 4개를 맞물려 배치하면 직사각형을 합동 4조각으로 나눌 수 있습니다.'
                    }),
                    () => ({
                        id: 34, type: 'split_grid',
                        condition: '굵은 십자(+) 모양(12칸)을 모양과 크기가 똑같은 4조각으로 나누세요.',
                        hint: '정중앙을 기준으로 가로·세로 정중앙선(또는 90도 회전 대칭)으로 3칸짜리 조각 4개로 나누세요.',
                        rows: 4, cols: 4,
                        activeCells: [
                            [0,1],[0,2],
                            [1,0],[1,1],[1,2],[1,3],
                            [2,0],[2,1],[2,2],[2,3],
                            [3,1],[3,2]
                        ],
                        parts: 4,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '2,1|2,2', '3,1|3,2', '1,0|2,0', '1,1|2,1', '1,2|2,2', '1,3|2,3'],
                        explanation: '가로·세로 정중앙선을 그으면 3칸짜리 ㄱ자 조각 4개로 완벽히 나뉩니다.'
                    }),
                    () => ({
                        id: 35, type: 'split_grid',
                        condition: '굵은 T자 모양(12칸)을 모눈 선을 따라 합동인 4조각으로 나누세요.',
                        hint: '12칸 ÷ 4조각 = 3칸씩입니다. 위쪽 가로 6칸과 아래 기둥 6칸을 각각 반으로 갈라 보세요.',
                        rows: 4, cols: 6,
                        activeCells: [
                            [0,0],[0,1],[0,2],[0,3],[0,4],[0,5],
                            [1,2],[1,3],
                            [2,2],[2,3],
                            [3,2],[3,3]
                        ],
                        parts: 4,
                        sampleSolution: ['0,2|0,3', '0,2|1,2', '0,3|1,3', '1,2|1,3', '2,2|2,3', '3,2|3,3'],
                        explanation: '3×1 일자형 막대 4개(가로 2개, 세로 2개)로 나누면 모두 합동이 됩니다.'
                    }),
                    () => ({
                        id: 36, type: 'split_grid',
                        condition: '큰 ㄱ자 도형(12칸)을 모양과 크기가 똑같은 4조각으로 나누세요.',
                        hint: '가운데에 작은 ㄱ자(3칸) 1개를 두고, 주변을 작은 ㄱ자 3개가 감싸도록 나누세요!',
                        rows: 4, cols: 4,
                        activeCells: [
                            [0,0],[0,1],[1,0],[1,1],
                            [2,0],[2,1],[2,2],[2,3],
                            [3,0],[3,1],[3,2],[3,3]
                        ],
                        parts: 4,
                        sampleSolution: ['0,0|1,0', '1,0|1,1', '1,1|1,2', '1,2|2,2', '2,1|2,2', '2,1|3,1', '2,2|2,3', '2,3|3,3'],
                        explanation: '중앙의 작은 ㄱ자를 중심으로 나머지 3개의 작은 ㄱ자가 감싸는 형태가 정답입니다.'
                    })
                ]
            },
            {
                level: 4,
                title: '4단계',
                activityName: '고난도 공간 추론 (3~4조각 심화)',
                guide: '전체 칸 수의 약수와 회전 대칭, 기호 분리 조건을 추론하여 3~4개의 합동 조각으로 나누세요.',
                problems: [
                    () => ({
                        id: 37, type: 'split_grid',
                        condition: '주어진 15칸 비정형 도형을 모눈 선을 따라 모양과 크기가 완전히 같은 3조각으로 나누세요.',
                        hint: '15칸 ÷ 3조각 = 5칸씩입니다. 5칸짜리 P자 모양 3개로 맞물리게 나누어 보세요.',
                        rows: 4, cols: 5,
                        activeCells: [
                            [0,0],[0,1],[0,2],
                            [1,0],[1,1],[1,2],[1,3],
                            [2,0],[2,1],[2,2],[2,3],[2,4],
                            [3,1],[3,2],[3,3]
                        ],
                        parts: 3,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '2,0|2,1', '2,1|3,1', '1,2|2,2', '2,2|2,3', '2,3|3,3'],
                        explanation: '5칸짜리 P 펜토미노 3개를 회전시켜 끼워 맞추면 15칸 다각형이 완성됩니다.'
                    }),
                    () => ({
                        id: 38, type: 'split_grid',
                        condition: '네 귀퉁이가 불규칙하게 패인 16칸 도형을 합동인 4조각으로 나누세요.',
                        hint: '16칸 ÷ 4조각 = 4칸씩입니다. 튀어나온 1칸 돌기를 감싸는 4칸짜리 L자 4개를 찾으세요.',
                        rows: 5, cols: 5,
                        activeCells: [
                            [0,1],[0,2],
                            [1,1],[1,2],[1,3],[1,4],
                            [2,0],[2,1],[2,2],[2,3],
                            [3,1],[3,2],[3,3],
                            [4,1],[4,2],[4,3]
                        ],
                        parts: 4,
                        sampleSolution: ['0,2|1,2', '1,2|1,3', '1,1|2,1', '2,1|2,2', '2,2|2,3', '2,3|3,3', '3,1|3,2', '4,1|4,2'],
                        explanation: '4칸짜리 L 테트로미노 4개를 회전·반전하여 배치하면 16칸 요철 다각형이 나뉩니다.'
                    }),
                    () => ({
                        id: 39, type: 'split_grid',
                        condition: '바람개비 모양의 20칸 대칭 도형을 모양과 크기가 똑같은 4조각으로 나누세요.',
                        hint: '20칸 ÷ 4조각 = 5칸씩입니다. 정중앙에서 시작해 시계 방향으로 90도씩 회전하는 경로를 그리세요.',
                        rows: 6, cols: 6,
                        activeCells: [
                            [0,2],
                            [1,1],[1,2],[1,3],[1,4],
                            [2,1],[2,2],[2,3],[2,4],[2,5],
                            [3,0],[3,1],[3,2],[3,3],[3,4],
                            [4,1],[4,2],[4,3],[4,4],
                            [5,3]
                        ],
                        parts: 4,
                        sampleSolution: ['1,2|1,3', '2,2|2,3', '2,3|3,3', '3,3|3,4', '3,2|3,3', '3,2|4,2', '2,1|2,2', '2,2|3,2'],
                        explanation: '4방향 회전 대칭 도형이므로 중심에서 한 갈래 선만 정하면 90도씩 돌려 5칸짜리 합동 조각 4개가 나옵니다.'
                    }),
                    () => ({
                        id: 40, type: 'split_grid',
                        condition: '정사각형(16칸)을 2×2 정사각형이나 1×4 막대가 아닌, 4칸짜리 L자 조각 4개로 나누세요.',
                        hint: '네 귀퉁이를 각각 감싸는 4개의 L자 조각을 90도씩 회전시켜 배치해 보세요.',
                        rows: 4, cols: 4,
                        activeCells: Array.from({length:16}, (_,i)=>[Math.floor(i/4), i%4]),
                        parts: 4,
                        sampleSolution: ['0,2|0,3', '1,2|1,3', '1,1|2,1', '2,0|2,1', '1,2|2,2', '2,2|3,2', '2,1|2,2', '0,1|1,1', '1,1|1,2', '2,1|3,1', '2,2|2,3'],
                        explanation: '정사각형을 회전 대칭 L자 4개로 나누는 영재원 대표 분할법입니다.'
                    }),
                    () => ({
                        id: 41, type: 'split_grid',
                        condition: '정사각형(16칸)을 모눈 선을 따라 4칸짜리 T자 조각 4개로 나누세요.',
                        hint: '네 변의 가운데 3칸씩을 T자의 윗부분으로 두고, 튀어나온 1칸이 안쪽을 향하게 배치하세요.',
                        rows: 4, cols: 4,
                        activeCells: Array.from({length:16}, (_,i)=>[Math.floor(i/4), i%4]),
                        parts: 4,
                        sampleSolution: ['0,2|0,3', '1,1|1,2', '1,2|2,2', '0,0|1,0', '1,0|1,1', '2,1|2,2', '2,0|3,0', '2,1|3,1', '2,2|3,2', '1,3|2,3', '2,2|2,3', '3,1|3,2'],
                        explanation: '4개의 T 테트로미노가 서로 맞물려 4×4 정사각형을 빈틈없이 채웁니다.'
                    }),
                    () => ({
                        id: 42, type: 'split_grid',
                        condition: '정사각형(16칸)을 합동인 4조각으로 나누되, 각 조각에 ★이 정확히 1개씩 들어가도록 나누세요.',
                        hint: '2×2 정사각형 분할로는 별이 한 조각에 2개씩 몰립니다. 1×4 막대나 L자 4조각을 사용해 보세요!',
                        rows: 4, cols: 4,
                        activeCells: Array.from({length:16}, (_,i)=>[Math.floor(i/4), i%4]),
                        symbols: { '0,0': '★', '0,1': '★', '2,2': '★', '3,3': '★' },
                        parts: 4,
                        sampleSolution: ['0,0|0,1', '1,0|1,1', '2,0|2,1', '3,0|3,1', '0,2|0,3', '1,2|1,3', '2,2|2,3', '3,2|3,3', '0,1|0,2', '1,1|1,2', '2,1|2,2', '3,1|3,2'],
                        explanation: '1×4 세로 막대(또는 L자 4조각)로 나누면 인접한 두 별이 서로 다른 조각으로 분리됩니다.'
                    }),
                    () => ({
                        id: 43, type: 'split_grid',
                        condition: '정사각형(16칸)을 합동인 4조각으로 나누되, 각 조각마다 ★ 1개와 ● 1개가 모두 들어가도록 나누세요.',
                        hint: '가까이 있는 ★과 ●를 하나의 4칸 블록으로 묶고, 나머지 조각도 같은 모양이 되게 맞추세요.',
                        rows: 4, cols: 4,
                        activeCells: Array.from({length:16}, (_,i)=>[Math.floor(i/4), i%4]),
                        symbols: { '0,0': '★', '1,0': '●', '0,3': '★', '0,2': '●', '3,3': '★', '2,3': '●', '3,0': '★', '3,1': '●' },
                        parts: 4,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '1,0|2,0', '1,1|2,1', '1,2|2,2', '1,3|2,3', '2,1|2,2', '3,1|3,2'],
                        explanation: '네 귀퉁이를 감싸는 L자 4조각으로 나누면 각 귀퉁이의 ★ 1개와 ● 1개가 한 조각에 담깁니다.'
                    }),
                    () => ({
                        id: 44, type: 'split_grid',
                        condition: '주어진 18칸 계단형 육각형을 모눈 선을 따라 모양과 크기가 똑같은 3조각으로 나누세요.',
                        hint: '18칸 ÷ 3조각 = 6칸씩입니다. 6칸짜리 계단형 기둥 3조각으로 나누어 보세요.',
                        rows: 4, cols: 6,
                        activeCells: [
                            [0,0],[0,1],[0,2],[0,3],
                            [1,0],[1,1],[1,2],[1,3],[1,4],
                            [2,1],[2,2],[2,3],[2,4],[2,5],
                            [3,2],[3,3],[3,4],[3,5]
                        ],
                        parts: 3,
                        sampleSolution: ['0,1|0,2', '1,1|1,2', '2,1|2,2', '1,3|1,4', '2,3|2,4', '3,3|3,4'],
                        explanation: '세로 방향으로 6칸짜리 꺾인 기둥 3조각으로 분할하면 평행이동만으로도 완전히 겹쳐집니다.'
                    }),
                    () => ({
                        id: 45, type: 'split_grid',
                        condition: '가운데 2×2(4칸) 구멍이 뚫린 6×4 액자 도형(20칸)을 합동인 4조각으로 나누세요.',
                        hint: '20칸 ÷ 4조각 = 5칸씩입니다. 구멍을 둘러싼 4개의 영역을 5칸짜리 L자 4개로 나누어 보세요.',
                        rows: 4, cols: 6,
                        activeCells: Array.from({length:24}, (_,i)=>[Math.floor(i/6), i%6]).filter(([r,c]) => !((r===1||r===2)&&(c===2||c===3))),
                        parts: 4,
                        sampleSolution: ['0,1|0,2', '0,3|0,4', '1,1|2,1', '1,4|2,4', '3,1|3,2', '3,3|3,4'],
                        explanation: '가운데 2×2 빈칸을 중심으로 대칭되게 자르면 5칸짜리 L자 펜토미노 4조각으로 나뉩니다.'
                    }),
                    () => ({
                        id: 46, type: 'split_grid',
                        condition: '20칸짜리 대형 도형을 모눈 선을 따라 모양과 크기가 똑같은 4조각으로 나누세요.',
                        hint: '20칸 ÷ 4조각 = 5칸씩입니다. 5칸짜리 P자 조각 4개로 나누어 보세요.',
                        rows: 5, cols: 5,
                        activeCells: [
                            [0,0],[0,1],[0,2],[0,3],[0,4],
                            [1,0],[1,1],[1,2],[1,3],[1,4],
                            [2,1],[2,2],[2,3],
                            [3,1],[3,2],[3,3],
                            [4,1],[4,2],[4,3],
                            [4,0]
                        ],
                        parts: 4,
                        sampleSolution: ['0,2|0,3', '1,2|1,3', '1,0|2,0', '1,1|2,1', '1,2|2,2', '1,3|2,3', '1,4|2,4', '2,2|2,3', '3,2|3,3', '4,2|4,3'],
                        explanation: '5칸짜리 P자 조각 4개로 나누면 모양과 크기가 완전히 같은 4조각이 됩니다.'
                    }),
                    () => ({
                        id: 47, type: 'split_grid',
                        condition: '24칸짜리 큰 ㄱ자 도형을 모양과 크기가 똑같은 4조각으로 나누세요.',
                        hint: '24칸 ÷ 4조각 = 6칸씩입니다. 가운데 6칸짜리 ㄱ자를 두고 주변 3개가 감싸도록 나누세요.',
                        rows: 6, cols: 6,
                        activeCells: Array.from({length:36}, (_,i)=>[Math.floor(i/6), i%6]).filter(([r,c]) => !(r<3 && c>=3)),
                        parts: 4,
                        sampleSolution: ['0,0|1,0', '1,0|1,1', '2,0|3,0', '3,0|3,1', '3,1|3,2', '3,2|3,3', '3,3|4,3', '4,1|4,2', '4,2|4,3', '4,3|4,4', '4,4|5,4', '5,1|5,2'],
                        explanation: '12칸 ㄱ자 4등분 원리를 2배로 확장하여 6칸짜리 ㄱ자 4개로 회전 배치합니다.'
                    }),
                    () => ({
                        id: 48, type: 'split_grid',
                        condition: '최종 심화: 정사각형(16칸)을 합동인 4조각으로 나누되, 각 조각에 ★ 1개씩 들어가고 정사각형(2×2)이나 일자형(1×4)을 쓰지 마세요!',
                        hint: '4칸짜리 L자(또는 Z자) 테트로미노 4개로 90도 회전 대칭 분할해 보세요.',
                        rows: 4, cols: 4,
                        activeCells: Array.from({length:16}, (_,i)=>[Math.floor(i/4), i%4]),
                        symbols: { '0,1': '★', '1,3': '★', '2,0': '★', '3,2': '★' },
                        parts: 4,
                        sampleSolution: ['0,2|0,3', '1,2|1,3', '1,1|2,1', '2,0|2,1', '1,2|2,2', '2,2|3,2', '2,1|2,2', '0,1|1,1', '1,1|1,2', '2,1|3,1', '2,2|2,3'],
                        explanation: '4방향 회전 대칭 L자 4조각으로 나누면 대칭 위치에 놓인 4개의 별이 각 조각에 1개씩 정확히 배분됩니다.'
                    })
                ]
            }
        ],
        perimeter: [
            {
                level: 1, title: '1단계', mode: 'count', desc: '정사각형 모양의 바깥 둘레 길이를 구하세요 (한 변 = 1)', ruleBadge: '정사각형 둘레 구하기 (12문항)',
                problems: [
                    () => ({ shape: 'sq', color: '#93C5FD', border: '#2563EB', cells: [[2,0],[0,1],[1,1],[2,1],[0,2]] }),
                    () => ({ shape: 'sq', color: '#93C5FD', border: '#2563EB', cells: [[1,0],[0,1],[1,1],[2,1],[1,2]] }),
                    () => ({ shape: 'sq', color: '#93C5FD', border: '#2563EB', cells: [[1,0],[2,0],[0,1],[1,1],[1,2]] }),
                    () => ({ shape: 'sq', color: '#93C5FD', border: '#2563EB', cells: [[0,0],[1,0],[2,0],[1,1],[1,2]] }),
                    () => ({ shape: 'sq', color: '#86EFAC', border: '#16A34A', cells: [[0,0],[1,0],[2,0],[0,1],[1,1],[2,1]] }),
                    () => ({ shape: 'sq', color: '#86EFAC', border: '#16A34A', cells: [[0,0],[1,0],[2,0],[3,0],[4,0],[2,1]] }),
                    () => ({ shape: 'sq', color: '#86EFAC', border: '#16A34A', cells: [[1,0],[1,1],[1,2],[0,3],[1,3],[2,3]] }),
                    () => ({ shape: 'sq', color: '#86EFAC', border: '#16A34A', cells: [[0,0],[1,0],[2,0],[2,1],[2,2],[2,3]] }),
                    () => ({ shape: 'sq', color: '#FDA4AF', border: '#E11D48', cells: [[0,0],[1,0],[1,1],[1,2],[1,3],[2,3]] }),
                    () => ({ shape: 'sq', color: '#FDA4AF', border: '#E11D48', cells: [[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]] }),
                    () => ({ shape: 'sq', color: '#FDA4AF', border: '#E11D48', cells: [[1,0],[0,1],[1,1],[2,1],[1,2],[1,3]] }),
                    () => ({ shape: 'sq', color: '#FDA4AF', border: '#E11D48', cells: [[0,0],[2,0],[0,1],[1,1],[2,1],[1,2]] })
                ]
            },
            {
                level: 2, title: '2단계', mode: 'count', desc: '정삼각형 · 정육각형 모양의 바깥 둘레 길이를 구하세요 (한 변 = 1)', ruleBadge: '삼각·육각 둘레 구하기 (12문항)',
                problems: [
                    () => ({ shape: 'tri', color: '#FDE68A', border: '#D97706', cells: [[1,0,0],[0,0,1],[1,0,1],[0,1,0],[1,1,0],[0,1,1]] }),
                    () => ({ shape: 'tri', color: '#FDE68A', border: '#D97706', cells: [[0,0,1],[1,0,0],[1,0,1],[2,0,0],[1,1,0],[2,1,0]] }),
                    () => ({ shape: 'tri', color: '#FDE68A', border: '#D97706', cells: [[0,0,0],[0,0,1],[1,0,0],[1,0,1],[2,0,0],[2,0,1]] }),
                    () => ({ shape: 'tri', color: '#FDE68A', border: '#D97706', cells: [[1,0,0],[0,0,1],[1,0,1],[2,0,1],[0,1,0],[1,1,0]] }),
                    () => ({ shape: 'tri', color: '#E9D5FF', border: '#9333EA', cells: [[0,0,0],[0,0,1],[1,0,0],[1,0,1],[1,1,0]] }),
                    () => ({ shape: 'tri', color: '#E9D5FF', border: '#9333EA', cells: [[1,0,0],[0,0,1],[1,0,1],[0,1,0],[0,1,1]] }),
                    () => ({ shape: 'tri', color: '#E9D5FF', border: '#9333EA', cells: [[1,0,0],[1,0,1],[0,1,0],[1,1,0],[0,1,1],[1,1,1]] }),
                    () => ({ shape: 'tri', color: '#E9D5FF', border: '#9333EA', cells: [[1,0,0],[0,0,1],[1,0,1],[0,1,0],[1,1,0]] }),
                    () => ({ shape: 'hex', color: '#BAE6FD', border: '#0284C7', cells: [[0,1],[1,0],[1,1],[2,1]] }),
                    () => ({ shape: 'hex', color: '#BAE6FD', border: '#0284C7', cells: [[0,1],[1,0],[1,1],[2,1],[3,1]] }),
                    () => ({ shape: 'hex', color: '#BAE6FD', border: '#0284C7', cells: [[0,0],[1,0],[1,1],[2,1]] }),
                    () => ({ shape: 'hex', color: '#BAE6FD', border: '#0284C7', cells: [[0,1],[1,0],[2,0],[2,1]] })
                ]
            },
            {
                level: 3, title: '3단계', mode: 'attach1', desc: '주어진 도형에 분홍 조각 1개를 변끼리 붙여 목표 둘레를 만드세요', ruleBadge: '조각 1개 붙여 둘레 만들기 (16문항)',
                problems: [
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[0,0],[2,0],[0,1],[1,1],[2,1]], targetPerim: 10 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[0,0],[2,0],[0,1],[1,1],[2,1]], targetPerim: 14 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[0,0],[2,0],[0,1],[1,1],[2,1],[1,2]], targetPerim: 12 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[0,0],[2,0],[0,1],[1,1],[2,1],[1,2]], targetPerim: 14 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[0,0],[2,0],[0,1],[1,1],[2,1],[1,2]], targetPerim: 16 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[1,0],[0,1],[1,1],[2,1],[3,1],[0,2],[2,2]], targetPerim: 12 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[1,0],[0,1],[1,1],[2,1],[3,1],[0,2],[2,2]], targetPerim: 14 }),
                    () => ({ shape: 'sq', baseColor: '#FEF3C7', baseBorder: '#D97706', baseCells: [[1,0],[0,1],[1,1],[2,1],[3,1],[0,2],[2,2]], targetPerim: 16 }),
                    () => ({ shape: 'tri', baseColor: '#DBEAFE', baseBorder: '#2563EB', baseCells: [[0,0,1],[1,0,1],[0,1,0],[1,1,0],[0,1,1]], targetPerim: 6 }),
                    () => ({ shape: 'tri', baseColor: '#DBEAFE', baseBorder: '#2563EB', baseCells: [[0,0,1],[1,0,1],[0,1,0],[1,1,0],[0,1,1]], targetPerim: 7 }),
                    () => ({ shape: 'tri', baseColor: '#DBEAFE', baseBorder: '#2563EB', baseCells: [[0,0,1],[1,0,1],[0,1,0],[1,1,0],[0,1,1]], targetPerim: 9 }),
                    () => ({ shape: 'tri', baseColor: '#DBEAFE', baseBorder: '#2563EB', baseCells: [[0,0,1],[1,0,1],[2,0,1],[0,1,0],[1,1,0],[0,1,1]], targetPerim: 7 }),
                    () => ({ shape: 'tri', baseColor: '#DBEAFE', baseBorder: '#2563EB', baseCells: [[0,0,1],[1,0,1],[2,0,1],[0,1,0],[1,1,0],[0,1,1]], targetPerim: 9 }),
                    () => ({ shape: 'hex', baseColor: '#DCFCE7', baseBorder: '#16A34A', baseCells: [[0,1],[1,0],[2,0],[2,1]], targetPerim: 16 }),
                    () => ({ shape: 'hex', baseColor: '#DCFCE7', baseBorder: '#16A34A', baseCells: [[0,1],[1,0],[2,0],[2,1]], targetPerim: 20 }),
                    () => ({ shape: 'hex', baseColor: '#DCFCE7', baseBorder: '#16A34A', baseCells: [[0,1],[1,0],[2,0],[2,1]], targetPerim: 22 })
                ]
            },
            {
                level: 4, title: '4단계', mode: 'gridBuild', desc: '같은 도형으로 같은 둘레 · 서로 다른 모양 2개를 한 화면에 완성하세요', ruleBadge: '같은 둘레 · 다른 모양 2개 (12문항)',
                problems: [
                    () => ({ shape: 'sq', cols: 5, rows: 4, exactTiles: 5, targetPerim: 10, label: '정사각형 5개 · 둘레 10 (서로 다른 2가지)' }),
                    () => ({ shape: 'sq', cols: 5, rows: 4, exactTiles: 5, targetPerim: 12, label: '정사각형 5개 · 둘레 12 (서로 다른 2가지)' }),
                    () => ({ shape: 'sq', cols: 5, rows: 4, exactTiles: 6, targetPerim: 12, label: '정사각형 6개 · 둘레 12 (서로 다른 2가지)' }),
                    () => ({ shape: 'sq', cols: 6, rows: 4, exactTiles: 6, targetPerim: 14, label: '정사각형 6개 · 둘레 14 (서로 다른 2가지)' }),
                    () => ({ shape: 'tri', gridCells: TRI_GRID_24, exactTiles: 5, targetPerim: 7, label: '정삼각형 5개 · 둘레 7 (서로 다른 2가지)' }),
                    () => ({ shape: 'tri', gridCells: TRI_GRID_24, exactTiles: 5, targetPerim: 8, label: '정삼각형 5개 · 둘레 8 (서로 다른 2가지)' }),
                    () => ({ shape: 'tri', gridCells: TRI_GRID_24, exactTiles: 6, targetPerim: 8, label: '정삼각형 6개 · 둘레 8 (서로 다른 2가지)' }),
                    () => ({ shape: 'tri', gridCells: TRI_GRID_24, exactTiles: 6, targetPerim: 9, label: '정삼각형 6개 · 둘레 9 (서로 다른 2가지)' }),
                    () => ({ shape: 'hex', gridCells: HEX_GRID_16, exactTiles: 3, targetPerim: 14, label: '정육각형 3개 · 둘레 14 (서로 다른 2가지)' }),
                    () => ({ shape: 'hex', gridCells: HEX_GRID_16, exactTiles: 4, targetPerim: 14, label: '정육각형 4개 · 둘레 14 (서로 다른 2가지)' }),
                    () => ({ shape: 'hex', gridCells: HEX_GRID_16, exactTiles: 4, targetPerim: 16, label: '정육각형 4개 · 둘레 16 (서로 다른 2가지)' }),
                    () => ({ shape: 'hex', gridCells: HEX_GRID_16, exactTiles: 4, targetPerim: 18, label: '정육각형 4개 · 둘레 18 (서로 다른 2가지)' })
                ]
            }
        ],
        area: [
            {
                level: 1, title: '1단계', mode: 'countArea', shape: 'sq',
                desc: '작은 정사각형 1개의 넓이를 1이라 할 때, 성냥개비 모양의 넓이를 구하세요',
                ruleBadge: '정사각 넓이 구하기 (12문항)',
                problems: [
                    { cells: [[0,0],[1,0],[2,0]] },
                    { cells: [[0,0],[1,0],[0,1],[1,1]] },
                    { cells: [[1,0],[0,1],[1,1],[2,1]] },
                    { cells: [[0,0],[1,0],[2,0],[2,1]] },
                    { cells: [[0,0],[1,0],[2,0],[2,1],[2,2]] },
                    { cells: [[0,0],[1,0],[2,0],[1,1],[2,1]] },
                    { cells: [[1,0],[0,1],[1,1],[2,1],[1,2]] },
                    { cells: [[0,0],[1,0],[1,1],[2,1],[2,2]] },
                    { cells: [[0,0],[1,0],[2,0],[1,1],[0,2],[1,2],[2,2]] },
                    { cells: [[0,0],[1,0],[2,0],[3,0],[0,1],[1,1],[2,1]] },
                    { cells: [[1,0],[2,0],[0,1],[1,1],[2,1],[3,1],[1,2],[2,2]] },
                    { cells: [[2,0],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[4,2]] }
                ]
            },
            {
                level: 2, title: '2단계', mode: 'countArea', shape: 'tri',
                desc: '작은 정삼각형 1개의 넓이를 1이라 할 때, 성냥개비 모양의 넓이를 구하세요',
                ruleBadge: '정삼각 넓이 구하기 (12문항)',
                problems: [
                    { cells: [[0,0,0],[0,0,1]] },
                    { cells: [[0,0,0],[0,0,1],[1,0,0]] },
                    { cells: [[1,0,0],[0,1,0],[0,1,1],[1,1,0]] },
                    { cells: [[0,0,1],[1,0,1],[0,1,0],[1,1,0]] },
                    { cells: [[1,0,0],[0,0,1],[1,0,1],[2,0,1]] },
                    { cells: [[1,0,0],[0,0,1],[1,0,1],[0,1,0],[1,1,0]] },
                    { cells: [[0,0,0],[1,0,0],[0,0,1],[1,0,1],[2,0,1]] },
                    { cells: [[1,0,0],[0,0,1],[1,0,1],[0,1,0],[1,1,0],[0,1,1]] },
                    { cells: [[0,0,1],[1,0,0],[1,0,1],[1,1,0],[0,1,1],[1,1,1]] },
                    { cells: [[1,0,0],[1,0,1],[2,0,1],[0,1,0],[1,1,0],[0,1,1]] },
                    { cells: [[1,0,0],[0,1,0],[0,1,1],[1,1,0],[0,2,0],[0,2,1],[1,2,0]] },
                    { cells: [[1,0,0],[0,0,1],[1,0,1],[2,0,1],[0,1,0],[1,1,0],[2,1,0],[0,1,1],[1,1,1],[2,1,1],[0,2,0],[1,2,0]] }
                ]
            },
            {
                level: 3, title: '3단계', mode: 'moveMatch', shape: 'sq',
                desc: '성냥개비를 옮기거나 정해진 개수로 목표 넓이의 닫힌 모양을 만드세요',
                ruleBadge: '사각 성냥개비 넓이 조작 (12문항)',
                problems: [
                    { cols: 4, rows: 3, moveCount: 2, targetArea: 3, label: '2개 움직여 넓이 3 만들기', initialCells: [[1,0],[2,0],[1,1],[2,1]] },
                    { cols: 4, rows: 3, moveCount: 4, targetArea: 2, label: '4개 움직여 넓이 2 만들기', initialCells: [[1,0],[2,0],[1,1],[2,1]] },
                    { cols: 5, rows: 4, moveCount: 2, targetArea: 5, label: '2×3 직사각형: 2개 움직여 넓이 5 만들기', initialCells: [[1,1],[2,1],[3,1],[1,2],[2,2],[3,2]] },
                    { cols: 5, rows: 4, moveCount: 3, targetArea: 4, label: '2×3 직사각형: 3개 움직여 넓이 4 만들기', initialCells: [[1,1],[2,1],[3,1],[1,2],[2,2],[3,2]] },
                    { cols: 5, rows: 4, moveCount: 2, targetArea: 4, label: '2개 움직여 넓이 4 만들기', initialCells: [[2,0],[3,0],[1,1],[2,1],[3,1]] },
                    { cols: 5, rows: 4, moveCount: 3, targetArea: 3, label: '3개 움직여 넓이 3 만들기', initialCells: [[2,0],[3,0],[1,1],[2,1],[3,1]] },
                    { cols: 5, rows: 4, moveCount: 4, targetArea: 4, label: '2×3 직사각형: 4개 움직여 넓이 4 만들기', initialCells: [[1,1],[2,1],[3,1],[1,2],[2,2],[3,2]] },
                    { cols: 5, rows: 4, moveCount: 5, targetArea: 9, label: '5개 움직여 넓이 9 만들기', initialCells: [[2,0],[1,1],[2,1],[1,2],[2,2],[3,2]] },
                    { cols: 5, rows: 4, moveCount: 5, targetArea: 5, label: '5개 움직여 넓이 5 만들기', initialCells: [[2,0],[1,1],[2,1],[1,2],[2,2],[3,2]] },
                    { cols: 5, rows: 4, freeBuildCount: 12, targetArea: 5, label: '성냥개비 12개로 넓이 5 만들기 (십자·U자 등)', initialCells: [] },
                    { cols: 5, rows: 4, freeBuildCount: 12, targetArea: 6, label: '성냥개비 12개로 넓이 6 만들기 (2×3 직사각 등)', initialCells: [] },
                    { cols: 5, rows: 4, freeBuildCount: 12, targetArea: 9, label: '성냥개비 12개로 가장 큰 넓이 9 만들기!', initialCells: [] }
                ]
            },
            {
                level: 4, title: '4단계', mode: 'moveMatch', shape: 'tri',
                desc: '정삼각형 모눈 위 성냥개비를 정해진 개수만큼 움직여 목표 넓이를 만드세요',
                ruleBadge: '삼각 성냥개비 넓이 조작 (12문항)',
                problems: [
                    { cols: 5, rows: 4, moveCount: 2, targetArea: 4, label: '왕관: 2개 움직여 넓이 4 만들기', initialCells: [[2,1,0],[1,1,1],[2,1,1],[3,1,1]] },
                    { cols: 5, rows: 4, moveCount: 4, targetArea: 4, label: '왕관: 4개 움직여 넓이 4 만들기 (다른 모양)', initialCells: [[2,1,0],[1,1,1],[2,1,1],[3,1,1]] },
                    { cols: 5, rows: 4, moveCount: 3, targetArea: 3, label: '왕관: 3개 움직여 넓이 3 만들기', initialCells: [[2,1,0],[1,1,1],[2,1,1],[3,1,1]] },
                    { cols: 4, rows: 3, moveCount: 2, targetArea: 4, label: '정육각형: 2개 움직여 넓이 4 만들기', initialCells: [[2,0,0],[1,0,1],[2,0,1],[1,1,0],[2,1,0],[1,1,1]] },
                    { cols: 4, rows: 3, moveCount: 3, targetArea: 3, label: '정육각형: 3개 움직여 넓이 3 만들기', initialCells: [[2,0,0],[1,0,1],[2,0,1],[1,1,0],[2,1,0],[1,1,1]] },
                    { cols: 4, rows: 3, moveCount: 4, targetArea: 2, label: '정육각형: 4개 움직여 넓이 2 만들기', initialCells: [[2,0,0],[1,0,1],[2,0,1],[1,1,0],[2,1,0],[1,1,1]] },
                    { cols: 5, rows: 4, moveCount: 2, targetArea: 7, label: '큰 사다리꼴: 2개 움직여 넓이 7 만들기', initialCells: [[1,1,0],[2,1,0],[1,1,1],[2,1,1],[3,1,1],[1,2,0],[2,2,0],[3,2,0]] },
                    { cols: 5, rows: 4, moveCount: 3, targetArea: 6, label: '큰 사다리꼴: 3개 움직여 넓이 6 만들기', initialCells: [[1,1,0],[2,1,0],[1,1,1],[2,1,1],[3,1,1],[1,2,0],[2,2,0],[3,2,0]] },
                    { cols: 5, rows: 4, moveCount: 4, targetArea: 5, label: '큰 사다리꼴: 4개 움직여 넓이 5 만들기', initialCells: [[1,1,0],[2,1,0],[1,1,1],[2,1,1],[3,1,1],[1,2,0],[2,2,0],[3,2,0]] },
                    { cols: 4, rows: 3, moveCount: 2, targetArea: 7, label: '큰 정삼각형: 2개 움직여 넓이 7 만들기', initialCells: [[2,0,0],[1,1,0],[1,1,1],[2,1,0],[0,2,0],[0,2,1],[1,2,0],[1,2,1],[2,2,0]] },
                    { cols: 4, rows: 3, moveCount: 4, targetArea: 5, label: '큰 정삼각형: 4개 움직여 넓이 5 만들기', initialCells: [[2,0,0],[1,1,0],[1,1,1],[2,1,0],[0,2,0],[0,2,1],[1,2,0],[1,2,1],[2,2,0]] },
                    { cols: 4, rows: 3, moveCount: 6, targetArea: 3, label: '큰 정삼각형: 6개 움직여 넓이 3 만들기', initialCells: [[2,0,0],[1,1,0],[1,1,1],[2,1,0],[0,2,0],[0,2,1],[1,2,0],[1,2,1],[2,2,0]] }
                ]
            }
        ],
        cube: [
            {
                level: 1, title: '1단계', mode: 'countCubes',
                desc: '쌓기나무로 쌓은 입체 모양을 보고 전체 쌓기나무 개수를 직접 입력하세요',
                ruleBadge: '쌓기나무 개수 세기 (12문항)',
                problems: [
                    { grid: [[1,0,0],[2,1,0],[1,1,0]] },
                    { grid: [[2,1,0],[1,1,0],[1,0,0]] },
                    { grid: [[0,2,0],[1,2,1],[0,1,0]] },
                    { grid: [[2,0,0],[2,1,0],[1,1,1]] },
                    { grid: [[3,1,0],[2,1,0],[1,0,0]] },
                    { grid: [[2,2,0],[1,1,0],[1,0,1]] },
                    { grid: [[3,2,1],[1,1,0],[1,0,0]] },
                    { grid: [[2,1,1],[2,2,0],[1,0,0]] },
                    { grid: [[3,2,0],[2,1,1],[1,1,0]] },
                    { grid: [[3,1,0],[3,2,1],[1,1,0]] },
                    { grid: [[3,2,1],[2,2,0],[1,1,1]] },
                    { grid: [[4,2,1],[3,2,1],[2,1,0]] }
                ]
            },
            {
                level: 2, title: '2단계', mode: 'inputPlan',
                desc: '입체 모양을 보고 위에서 본 모양(바닥 칸)에 쌓인 층수를 숫자로 직접 입력하세요',
                ruleBadge: '위에서 본 모양에 층수 적기 (12문항)',
                problems: [
                    { grid: [[2,1,0],[1,0,0],[1,1,0]] },
                    { grid: [[1,2,0],[2,1,0],[0,1,0]] },
                    { grid: [[2,1,1],[1,0,0],[1,0,0]] },
                    { grid: [[3,1,0],[2,1,0],[1,0,0]] },
                    { grid: [[2,2,0],[1,1,1],[0,1,0]] },
                    { grid: [[3,2,0],[1,1,0],[1,0,1]] },
                    { grid: [[2,1,2],[1,2,1],[0,1,0]] },
                    { grid: [[3,2,1],[2,1,0],[1,0,0]] },
                    { grid: [[3,1,1],[2,2,0],[1,0,1]] },
                    { grid: [[3,2,0],[2,2,1],[1,1,0]] },
                    { grid: [[4,2,1],[2,1,0],[1,1,0]] },
                    { grid: [[3,3,1],[2,1,1],[1,2,0]] }
                ]
            },
            {
                level: 3, title: '3단계', mode: 'drawViews',
                desc: '입체 모양을 위 · 앞 · 옆(오른쪽)에서 바라본 모양을 각각 색칠하여 완성하세요',
                ruleBadge: '위·앞·옆에서 본 모양 그리기 (12문항)',
                problems: [
                    { grid: [[2,1,0],[1,0,0],[1,1,0]] },
                    { grid: [[1,2,0],[2,1,0],[0,1,0]] },
                    { grid: [[2,1,1],[1,0,0],[1,0,0]] },
                    { grid: [[3,1,0],[2,1,0],[1,0,0]] },
                    { grid: [[2,2,0],[1,1,1],[0,1,0]] },
                    { grid: [[3,2,0],[1,1,0],[1,0,1]] },
                    { grid: [[2,1,2],[1,2,1],[0,1,0]] },
                    { grid: [[3,2,1],[2,1,0],[1,0,0]] },
                    { grid: [[3,1,1],[2,2,0],[1,0,1]] },
                    { grid: [[3,2,0],[2,2,1],[1,1,0]] },
                    { grid: [[3,2,1],[2,2,0],[1,1,1]] },
                    { grid: [[4,2,1],[2,1,0],[1,1,0]] }
                ]
            },
            {
                level: 4, title: '4단계 (직접 · 추론 쌓기)', mode: 'mixedBuild',
                desc: '1~4번은 설계도를 보고 직접 쌓고, 5~12번은 위 · 앞 · 옆 모양 세 가지를 만족하도록 추론해 쌓으세요!',
                ruleBadge: '설계도 및 세 방향 추론 쌓기 (12문항)',
                problems: [
                    { subMode: 'buildFromPlan', label: '설계도 보고 쌓기 ①', grid: [[2,1,0],[1,0,0],[1,1,0]] },
                    { subMode: 'buildFromPlan', label: '설계도 보고 쌓기 ②', grid: [[3,1,0],[2,1,0],[1,0,0]] },
                    { subMode: 'buildFromPlan', label: '설계도 보고 쌓기 ③', grid: [[3,2,0],[1,1,0],[1,0,1]] },
                    { subMode: 'buildFromPlan', label: '설계도 보고 쌓기 ④', grid: [[3,2,1],[2,2,0],[1,1,1]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ①', grid: [[2,1,0],[1,0,0],[1,1,0]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ②', grid: [[1,2,0],[2,1,0],[0,1,0]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ③', grid: [[2,1,1],[1,0,0],[1,0,0]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ④', grid: [[3,1,0],[2,1,0],[1,0,0]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ⑤', grid: [[2,2,0],[1,1,1],[0,1,0]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ⑥', grid: [[3,2,0],[1,1,0],[1,0,1]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ⑦', grid: [[2,1,2],[1,2,1],[0,1,0]] },
                    { subMode: 'buildFromViews', label: '위·앞·옆 조건 추론 쌓기 ⑧', grid: [[3,2,1],[2,1,0],[1,0,0]] }
                ]
            }
        ],
        net: [
            /* -------------------- 1단계: 전개도의 이해와 평행한 면 (12문항) -------------------- */
            {
                level: 1, title: '1단계', ruleBadge: '전개도의 이해와 평행한 면 (12문항)',
                problems: [
                    {
                        id: 1, type: 'choice',
                        question: '다음 4개의 펼친그림 중 접었을 때 정육면체가 될 수 있는 것은 어느 것인가요?',
                        answer: 2,
                        hint: '가로로 4개의 정사각형이 나란히 있고, 위와 아래에 각각 1개씩 붙어 있는 모양을 찾아보세요.',
                        render: () => {
                            const opts = [
                                { id: 1, cells: [[0,0],[1,0],[2,0],[3,0],[0,1],[1,1]] },
                                { id: 2, cells: [[1,0],[0,1],[1,1],[2,1],[3,1],[2,2]] },
                                { id: 3, cells: [[0,0],[1,0],[2,0],[3,0],[4,0],[2,1]] },
                                { id: 4, cells: [[0,0],[1,0],[1,1],[2,1],[1,2]] }
                            ];
                            return `<div class="grid grid-cols-2 gap-3 sm:gap-4 w-full max-w-2xl">${opts.map(o => `
                                <button onclick="selectSingleChoice(${o.id})" class="net-choice-card p-3 rounded-2xl border-2 flex flex-col items-center gap-2 bg-white ${netState.selectedChoice === o.id ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200' : 'border-[#EADBC8]'}">
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${netState.selectedChoice === o.id ? 'bg-orange-500 text-white' : 'bg-[#FAF4E8] text-[#5C4E42]'}">보기 ${o.id}</span>
                                    ${renderNetGridSvg(o.cells, { unit: 34, pad: 10 })}
                                </button>`).join('')}</div>`;
                        }
                    },
                    {
                        id: 2, type: 'choice',
                        question: '가로 4cm, 세로 3cm, 높이 2cm인 직육면체를 펼쳐서 나올 수 없는 펼친그림은 어느 것인가요?',
                        answer: 3,
                        hint: '직육면체는 마주 보는 세 쌍의 면이 각각 합동이어야 합니다. 크기(가로×세로)가 다른 면이 섞인 보기를 찾으세요.',
                        render: () => {
                            const items = [
                                { id: 1, label: '면의 개수 6개, 마주 보는 면 3쌍 합동', valid: true, svg: `<svg width="190" height="115"><rect x="45" y="10" width="40" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="15" y="35" width="30" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="45" y="35" width="40" height="45" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="85" y="35" width="30" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="115" y="35" width="40" height="45" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="45" y="80" width="40" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/></svg>` },
                                { id: 2, label: '계단형 배열, 마주 보는 면 3쌍 합동', valid: true, svg: `<svg width="190" height="115"><rect x="20" y="15" width="35" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="55" y="15" width="45" height="25" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="55" y="40" width="45" height="35" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="100" y="40" width="35" height="35" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="100" y="75" width="35" height="25" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="135" y="75" width="45" height="25" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/></svg>` },
                                { id: 3, label: '한쪽 옆면의 폭이 다른 변과 맞지 않음', valid: false, svg: `<svg width="190" height="115"><rect x="45" y="10" width="40" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="15" y="35" width="30" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="45" y="35" width="40" height="45" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="85" y="35" width="52" height="45" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/><rect x="137" y="35" width="35" height="45" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="45" y="80" width="40" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/></svg>` },
                                { id: 4, label: '밑면이 양쪽에 1개씩 배치됨', valid: true, svg: `<svg width="190" height="115"><rect x="85" y="10" width="30" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="15" y="35" width="40" height="45" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="55" y="35" width="30" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="85" y="35" width="40" height="45" fill="#DCFCE7" stroke="#15803D" stroke-width="2"/><rect x="125" y="35" width="30" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="55" y="80" width="30" height="25" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/></svg>` }
                            ];
                            return `<div class="grid grid-cols-2 gap-3 w-full max-w-2xl">${items.map(o => `
                                <button onclick="selectSingleChoice(${o.id})" class="net-choice-card p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 bg-white ${netState.selectedChoice === o.id ? 'border-orange-500 bg-orange-50 ring-2 ring-orange-200' : 'border-[#EADBC8]'}">
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold ${netState.selectedChoice === o.id ? 'bg-orange-500 text-white' : 'bg-[#FAF4E8] text-[#5C4E42]'}">보기 ${o.id}</span>
                                    ${o.svg}
                                </button>`).join('')}</div>`;
                        }
                    },
                    {
                        id: 3, type: 'interactive_edges',
                        question: '실선만 그려진 직육면체 펼친그림에서 안쪽 접는 선(5곳)을 모두 클릭해 점선으로 바꾸세요.',
                        answerEdges: ['e1', 'e2', 'e3', 'e4', 'e5'],
                        hint: '바깥쪽 테두리는 자르는 선(실선)이고, 두 면이 맞닿아 안쪽으로 접히는 선 5개를 클릭하세요.',
                        render: () => {
                            const edges = [
                                { id: 'e1', x1: 110, y1: 80, x2: 170, y2: 80 },
                                { id: 'e2', x1: 110, y1: 80, x2: 110, y2: 150 },
                                { id: 'e3', x1: 170, y1: 80, x2: 170, y2: 150 },
                                { id: 'e4', x1: 230, y1: 80, x2: 230, y2: 150 },
                                { id: 'e5', x1: 110, y1: 150, x2: 170, y2: 150 }
                            ];
                            return `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4 flex flex-col items-center gap-2">
                                <svg width="340" height="230" class="select-none">
                                    <polygon points="110,20 170,20 170,80 290,80 290,150 170,150 170,210 110,210 110,150 50,150 50,80 110,80" fill="#FEF3C7" stroke="#78350F" stroke-width="3"/>
                                    ${edges.map(e => {
                                        const picked = netState.interactiveSet.has(e.id);
                                        return `<line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" stroke="${picked ? '#2563EB' : '#78350F'}" stroke-width="3.5" ${picked ? 'stroke-dasharray="7,5"' : ''}/>
                                                <line x1="${e.x1}" y1="${e.y1}" x2="${e.x2}" y2="${e.y2}" onclick="toggleInteractiveCell('${e.id}')" stroke="transparent" stroke-width="20" class="cursor-pointer"/>`;
                                    }).join('')}
                                </svg>
                                <span class="text-xs font-bold text-[#6E5D4F]">선택된 접는 선: ${netState.interactiveSet.size} / 5개</span>
                            </div>`;
                        }
                    },
                    {
                        id: 4, type: 'text', placeholder: '면 기호 입력',
                        question: '정육면체 펼친그림을 접었을 때, 색칠한 면(가)과 마주 보는(평행한) 면의 기호를 입력하세요.',
                        answer: '라',
                        hint: '한 줄로 이어진 면에서 한 칸 건너뛴 면이 서로 마주 봅니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'마'], [0,1,'가','#FDBA74'], [1,1,'나'], [2,1,'다'], [3,1,'라'], [2,2,'바']
                        ], { unit: 58 })}</div>`
                    },
                    {
                        id: 5, type: 'text', placeholder: '기호 4개 (예: 가나다라)',
                        question: '직육면체 펼친그림을 접었을 때, 색칠한 면(다)과 수직으로 만나는 면의 기호 4개를 모두 입력하세요.',
                        answerSet: ['가', '나', '라', '바'],
                        hint: '총 6개의 면 중 마주 보는 평행한 면(마) 1개를 제외한 나머지 4개의 면이 모두 수직으로 만납니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'가'], [0,1,'나'], [1,1,'다','#93C5FD'], [2,1,'라'], [3,1,'마'], [1,2,'바']
                        ], { unit: 58 })}</div>`
                    },
                    {
                        id: 6, type: 'text', placeholder: '기호 입력',
                        question: '직육면체 펼친그림에서 면 [나]와 크기와 모양이 같은(합동인) 면의 기호를 입력하세요.',
                        answer: '라',
                        hint: '접었을 때 서로 평행하게 마주 보는 면끼리 합동입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'가','#DBEAFE'], [0,1,'나','#FDE68A'], [1,1,'다','#DCFCE7'], [2,1,'라','#FDE68A'], [3,1,'마','#DCFCE7'], [1,2,'바','#DBEAFE']
                        ], { unit: 58 })}</div>`
                    },
                    {
                        id: 7, type: 'interactive_grid',
                        question: '5개의 면만 그려진 모눈종이 위의 점선 칸 1곳을 클릭해 정육면체 펼친그림을 완성하세요.',
                        validAnswers: ['0,0', '1,0', '2,0', '3,0'],
                        hint: '현재 아래쪽(2행)에 1개가 있으므로, 위쪽(0행)의 네 칸 중 아무 곳이나 1칸을 추가하면 정육면체가 됩니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,1], [1,1], [2,1], [3,1], [2,2]
                        ], { unit: 54, showGrid: true, gridCols: 4, gridRows: 3, gridStartX: 0, gridStartY: 0, clickableEmpty: true })}</div>`
                    },
                    {
                        id: 8, type: 'interactive_grid',
                        question: '계단 모양의 5개 면에 점선 칸 1곳을 추가해 정육면체 펼친그림을 완성하세요.',
                        validAnswers: ['0,2', '1,2', '2,2', '3,2'],
                        hint: '아래쪽(2행)에 1개의 면을 이어 붙여 2-3-1 또는 2-2-2 형태를 완성해 보세요.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,0], [1,0], [1,1], [2,1], [3,1]
                        ], { unit: 54, showGrid: true, gridCols: 4, gridRows: 3, gridStartX: 0, gridStartY: 0, clickableEmpty: true })}</div>`
                    },
                    {
                        id: 9, type: 'text', placeholder: '숫자 입력',
                        question: '정육면체 펼친그림의 한 변의 길이가 4cm일 때, 펼친그림 바깥쪽 테두리의 전체 둘레는 몇 cm인가요?',
                        answer: '56',
                        hint: '정육면체 펼친그림의 바깥 테두리는 항상 한 모서리 14개 길이와 같습니다. (4 × 14)',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0], [0,1], [1,1], [2,1], [3,1], [1,2]
                        ], {
                            unit: 54,
                            extraSvg: (ox, oy, u) => `<text x="${ox + u * 1.5}" y="${oy - 5}" text-anchor="middle" fill="#DC2626" font-size="15" font-weight="bold">4cm</text>`
                        })}</div>`
                    },
                    {
                        id: 10, type: 'text', placeholder: '숫자 입력',
                        question: '다음 펼친그림을 접어 만든 입체도형의 꼭짓점 수와 모서리 수의 합은 얼마인가요?',
                        answer: '20',
                        hint: '직육면체의 꼭짓점은 8개, 모서리는 12개입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'가'], [0,1,'나'], [1,1,'다'], [2,1,'라'], [3,1,'마'], [2,2,'바']
                        ], { unit: 54, fill: '#E0E7FF', stroke: '#3730A3' })}</div>`
                    },
                    {
                        id: 11, type: 'choice',
                        question: '다음 도형이 정육면체의 펼친그림이 될 수 없는 가장 알맞은 이유는 무엇인가요?',
                        answer: 2,
                        hint: '접었을 때 위쪽에 있는 두 면이 같은 위치에서 만나는지 상상해 보세요.',
                        render: () => {
                            const choices = [
                                { id: 1, text: '정사각형의 개수가 5개밖에 되지 않기 때문입니다.' },
                                { id: 2, text: '접었을 때 두 면이 서로 겹쳐지고 한쪽 면이 비기 때문입니다.' },
                                { id: 3, text: '각 면의 크기가 서로 달라 합동이 아니기 때문입니다.' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5 w-full max-w-2xl">
                                <div class="bg-white border border-[#EADBC8] rounded-2xl p-4 shrink-0">${renderNetGridSvg([
                                    [0,0], [2,0], [0,1], [1,1], [2,1], [3,1]
                                ], { unit: 46, fill: '#FEE2E2', stroke: '#DC2626' })}</div>
                                <div class="flex flex-col gap-2.5 flex-1 w-full">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="p-3.5 rounded-2xl border-2 text-left text-sm font-bold transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E] hover:bg-amber-50/50'}">
                                        ${c.id}. ${c.text}
                                    </button>`).join('')}</div>
                            </div>`;
                        }
                    },
                    {
                        id: 12, type: 'text', placeholder: '면 기호 입력',
                        question: '직육면체 펼친그림에서 색칠한 두 면 [가]와 [바]가 서로 평행할 때, 면 [나]와 평행한 면은 무엇인가요?',
                        answer: '라',
                        hint: '나란히 붙은 4개의 옆면 중 한 칸 건너뛴 면이 서로 평행합니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,0,'가','#FBCFE8'], [0,1,'나'], [1,1,'다'], [2,1,'라'], [3,1,'마'], [3,2,'바','#FBCFE8']
                        ], { unit: 56 })}</div>`
                    }
                ]
            },

            /* -------------------- 2단계: 만나는 구성 요소와 길이 계산 (12문항) -------------------- */
            {
                level: 2, title: '2단계', ruleBadge: '만나는 점·선분과 길이 계산 (12문항)',
                problems: [
                    {
                        id: 1, type: 'text', placeholder: '기호 2개 입력',
                        question: '2-3-1 모양의 정육면체 펼친그림을 접었을 때, 빨간 선분 [ㄱㄴ]과 맞닿는 선분의 기호를 입력하세요.',
                        answerSet: ['ㄷ', 'ㄹ'],
                        hint: '점 ㄴ을 축으로 위쪽 면을 90도 접어 내리면 선분 ㄱㄴ이 오른쪽 옆면의 위쪽 변과 만납니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,0], [1,0], [1,1], [2,1], [3,1], [2,2]
                        ], {
                            unit: 58,
                            extraSvg: (ox, oy, u) => `
                                <line x1="${ox + u * 2}" y1="${oy}" x2="${ox + u * 2}" y2="${oy + u}" stroke="#EF4444" stroke-width="5"/>
                                <text x="${ox + u * 2 + 8}" y="${oy + 14}" fill="#DC2626" font-size="16" font-weight="900">ㄱ</text>
                                <text x="${ox + u * 2 + 8}" y="${oy + u - 4}" fill="#DC2626" font-size="16" font-weight="900">ㄴ</text>
                                <text x="${ox + u * 2 + 12}" y="${oy + u + 16}" fill="#2563EB" font-size="16" font-weight="900">ㄷ</text>
                                <text x="${ox + u * 3 - 16}" y="${oy + u + 16}" fill="#2563EB" font-size="16" font-weight="900">ㄹ</text>
                            `
                        })}</div>`
                    },
                    {
                        id: 2, type: 'text', placeholder: '기호 2개 입력',
                        question: '계단형 정육면체 펼친그림을 접었을 때, 빨간 점 [ㄱ]과 한 꼭짓점에서 만나는 점 2개의 기호를 입력하세요.',
                        answerSet: ['ㄴ', 'ㄷ'],
                        hint: '한 꼭짓점에는 세 개의 면이 모입니다. 점 ㄱ 주위로 접혀 올라오는 두 꼭짓점을 찾아보세요.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,0], [1,0], [1,1], [2,1], [2,2], [3,2]
                        ], {
                            unit: 56,
                            extraSvg: (ox, oy, u) => `
                                <circle cx="${ox + u}" cy="${oy + u * 2}" r="6" fill="#EF4444"/>
                                <text x="${ox + u - 18}" y="${oy + u * 2 + 6}" fill="#DC2626" font-size="16" font-weight="900">ㄱ</text>
                                <text x="${ox + 4}" y="${oy + u + 18}" fill="#2563EB" font-size="16" font-weight="900">ㄴ</text>
                                <text x="${ox + u * 2 - 16}" y="${oy + u * 3 - 6}" fill="#2563EB" font-size="16" font-weight="900">ㄷ</text>
                                <text x="${ox + u * 3 - 16}" y="${oy + u * 2 + 18}" fill="#2563EB" font-size="16" font-weight="900">ㄹ</text>
                            `
                        })}</div>`
                    },
                    {
                        id: 3, type: 'text', placeholder: '숫자 입력',
                        question: '직육면체 펼친그림의 전체 가로 길이가 22cm, 전체 세로 길이가 15cm이고 색칠한 면의 가로가 7cm일 때, 직육면체의 높이는 몇 cm인가요?',
                        answer: '5',
                        hint: '전체 가로(22cm)는 (가로 + 세로) × 2 이므로 가로 + 세로 = 11cm입니다. 가로가 7cm이므로 세로는 4cm이고, 전체 세로 15cm에서 세로 2번(8cm)을 빼면 높이가 나옵니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="360" height="230">
                                <rect x="95" y="25" width="75" height="45" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <rect x="45" y="70" width="50" height="65" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="95" y="70" width="75" height="65" fill="#FDBA74" stroke="#C2410C" stroke-width="2.5"/>
                                <rect x="170" y="70" width="50" height="65" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="220" y="70" width="75" height="65" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="95" y="135" width="75" height="45" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <text x="132" y="108" text-anchor="middle" fill="#7C2D12" font-size="14" font-weight="900">7cm</text>
                                <text x="170" y="205" text-anchor="middle" fill="#1E293B" font-size="14" font-weight="bold">전체 가로 = 22cm / 전체 세로 = 15cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 4, type: 'text', placeholder: '숫자 입력',
                        question: '가로 6cm, 세로 4cm, 높이 3cm인 직육면체를 그림과 같이 펼쳤을 때, 펼친그림의 전체 둘레는 몇 cm인가요?',
                        answer: '66',
                        hint: '펼친그림의 바깥 둘레는 잘린 모서리 7쌍(14개)의 길이 합과 같습니다. 6cm가 4개, 4cm가 6개, 3cm가 4개 있습니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="340" height="210">
                                <rect x="55" y="20" width="65" height="45" fill="#E0E7FF" stroke="#4338CA" stroke-width="2.2"/>
                                <rect x="55" y="65" width="65" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="120" y="65" width="45" height="55" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
                                <rect x="165" y="65" width="65" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="230" y="65" width="45" height="55" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
                                <rect x="165" y="120" width="65" height="45" fill="#E0E7FF" stroke="#4338CA" stroke-width="2.2"/>
                                <text x="87" y="15" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">6cm</text>
                                <text x="40" y="47" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">4cm</text>
                                <text x="40" y="96" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">3cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 5, type: 'text', placeholder: '숫자 입력',
                        question: '정육면체 펼친그림 전체의 넓이가 96㎠일 때, 이 펼친그림의 바깥쪽 둘레는 몇 cm인가요?',
                        answer: '56',
                        hint: '한 면의 넓이는 96 ÷ 6 = 16㎠이므로 한 모서리의 길이는 4cm입니다. 정육면체 전개도의 둘레는 한 모서리의 14배입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0], [0,1], [1,1], [2,1], [3,1], [2,2]
                        ], {
                            unit: 52, fill: '#DCFCE7', stroke: '#15803D',
                            extraSvg: (ox, oy, u) => `<text x="${ox + u * 2}" y="${oy + u * 1.5 + 6}" text-anchor="middle" fill="#14532D" font-size="15" font-weight="900">전체 넓이 96㎠</text>`
                        })}</div>`
                    },
                    {
                        id: 6, type: 'text', placeholder: '숫자 입력',
                        question: '직육면체의 모든 모서리 길이의 합이 68cm이고, 밑면의 가로가 8cm, 세로가 5cm일 때, 높이는 몇 cm인가요?',
                        answer: '4',
                        hint: '(가로 + 세로 + 높이) × 4 = 68이므로 가로 + 세로 + 높이 = 17cm입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="340" height="200">
                                <rect x="100" y="20" width="80" height="45" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <rect x="55" y="65" width="45" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="100" y="65" width="80" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="180" y="65" width="45" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="225" y="65" width="80" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="100" y="120" width="80" height="45" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <text x="140" y="47" text-anchor="middle" fill="#1E3A8A" font-size="13" font-weight="bold">8cm × 5cm</text>
                                <text x="140" y="97" text-anchor="middle" fill="#92400E" font-size="14" font-weight="bold">높이 = ? cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 7, type: 'choice',
                        question: '정육면체 펼친그림을 접었을 때, 빨간 선분 [ㄱㄴ]과 만나지도 않고 평행하지도 않은(꼬인 위치) 선분은 어느 것인가요?',
                        answer: 3,
                        hint: '입체로 접었을 때 선분 ㄱㄴ의 양 끝점과 만나지 않으면서 방향도 다른 모서리를 찾으세요.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 선분 ㄷㄹ' },
                                { id: 2, label: '② 선분 ㅁㅂ' },
                                { id: 3, label: '③ 선분 ㅅㅇ' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5">
                                <div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                                    [1,0], [0,1], [1,1], [2,1], [3,1], [1,2]
                                ], {
                                    unit: 54,
                                    extraSvg: (ox, oy, u) => `
                                        <line x1="${ox + u}" y1="${oy}" x2="${ox + u * 2}" y2="${oy}" stroke="#EF4444" stroke-width="5"/>
                                        <text x="${ox + u - 14}" y="${oy + 12}" fill="#DC2626" font-size="14" font-weight="900">ㄱ</text>
                                        <text x="${ox + u * 2 + 6}" y="${oy + 12}" fill="#DC2626" font-size="14" font-weight="900">ㄴ</text>
                                        <line x1="${ox + u}" y1="${oy + u * 3}" x2="${ox + u * 2}" y2="${oy + u * 3}" stroke="#2563EB" stroke-width="4"/>
                                        <text x="${ox + u * 1.5}" y="${oy + u * 3 + 16}" text-anchor="middle" fill="#2563EB" font-size="13" font-weight="bold">ㄷㄹ</text>
                                        <line x1="${ox}" y1="${oy + u}" x2="${ox}" y2="${oy + u * 2}" stroke="#16A34A" stroke-width="4"/>
                                        <text x="${ox - 16}" y="${oy + u * 1.5 + 5}" fill="#15803D" font-size="13" font-weight="bold">ㅁㅂ</text>
                                        <line x1="${ox + u * 3}" y1="${oy + u}" x2="${ox + u * 3}" y2="${oy + u * 2}" stroke="#9333EA" stroke-width="4"/>
                                        <text x="${ox + u * 3 + 16}" y="${oy + u * 1.5 + 5}" fill="#7E22CE" font-size="13" font-weight="bold">ㅅㅇ</text>
                                    `
                                })}</div>
                                <div class="flex flex-col gap-2.5">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="px-5 py-3 rounded-2xl border-2 font-bold text-sm transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                                `).join('')}</div>
                            </div>`;
                        }
                    },
                    {
                        id: 8, type: 'text', placeholder: '기호 3개 (예: 가나다)',
                        question: '펼친그림을 접었을 때, 빨간 점 [★]에서 만나는 세 면의 기호를 모두 입력하세요.',
                        answerSet: ['가', '나', '다'],
                        hint: '점 ★을 중심으로 접히면서 모서리가 맞닿는 3개의 면을 찾으세요.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,0,'가'], [1,0,'나'], [1,1,'다'], [2,1,'라'], [3,1,'마'], [2,2,'바']
                        ], {
                            unit: 58,
                            extraSvg: (ox, oy, u) => `
                                <circle cx="${ox + u}" cy="${oy + u}" r="7" fill="#EF4444"/>
                                <text x="${ox + u - 16}" y="${oy + u + 18}" fill="#DC2626" font-size="16" font-weight="900">★</text>
                            `
                        })}</div>`
                    },
                    {
                        id: 9, type: 'text', placeholder: '숫자 입력',
                        question: '직육면체 펼친그림을 접었을 때, 색칠한 면(밑면)과 수직으로 만나는 옆면 4개의 넓이의 합은 몇 ㎠인가요?',
                        answer: '84',
                        hint: '색칠한 밑면은 가로 6cm, 세로 4cm이고 높이는 3cm입니다. 옆면 4개의 넓이 합은 (6+4+6+4) × 3 입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="340" height="210">
                                <rect x="95" y="20" width="75" height="45" fill="#FDBA74" stroke="#C2410C" stroke-width="2.5"/>
                                <rect x="45" y="65" width="50" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="95" y="65" width="75" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="170" y="65" width="50" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="220" y="65" width="75" height="55" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="95" y="120" width="75" height="45" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <text x="132" y="15" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">6cm</text>
                                <text x="205" y="47" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">4cm</text>
                                <text x="25" y="96" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">3cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 10, type: 'text', placeholder: '숫자 입력',
                        question: '직육면체 펼친그림에 적힌 길이 중 접었을 때 맞닿는 변과 길이가 다른 잘못된 숫자 1개를 찾아, 바른 길이(숫자)를 입력하세요.',
                        answer: '6',
                        hint: '접었을 때 서로 맞닿아 한 모서리를 이루는 두 선분의 길이는 반드시 같아야 합니다. 8cm로 잘못 적힌 곳과 맞닿는 변을 찾아보세요.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="360" height="220">
                                <rect x="100" y="25" width="75" height="50" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <rect x="50" y="75" width="50" height="60" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="100" y="75" width="75" height="60" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
                                <rect x="175" y="75" width="50" height="60" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="225" y="75" width="75" height="60" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
                                <rect x="100" y="135" width="75" height="50" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <text x="137" y="18" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">6cm</text>
                                <text x="195" y="54" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">4cm</text>
                                <text x="30" y="110" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">3cm</text>
                                <text x="75" y="152" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">4cm</text>
                                <text x="200" y="152" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">4cm</text>
                                <text x="262" y="152" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">8cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 11, type: 'text', placeholder: '숫자 입력',
                        question: '가로 5cm, 세로 4cm, 높이 3cm인 직육면체 펼친그림의 바깥 테두리 총길이는 원래 직육면체의 모든 모서리 길이 합보다 몇 cm 더 긴가요?',
                        answer: '8',
                        hint: '모든 모서리 합 = (5+4+3)×4 = 48cm입니다. 전개도 테두리 합은 잘린 모서리 7쌍(14개)의 합으로 56cm입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0], [0,1], [1,1], [2,1], [3,1], [1,2]
                        ], {
                            unit: 50, fill: '#E0E7FF', stroke: '#4338CA',
                            extraSvg: (ox, oy, u) => `<text x="${ox + u * 2}" y="${oy + u * 2.6}" text-anchor="middle" fill="#1E293B" font-size="14" font-weight="bold">가로 5cm · 세로 4cm · 높이 3cm</text>`
                        })}</div>`
                    },
                    {
                        id: 12, type: 'text', placeholder: '숫자 입력',
                        question: '가로 10cm, 세로 8cm, 높이 5cm인 직육면체 상자를 끈으로 십자(+) 모양으로 한 바퀴씩 묶고 매듭에 14cm를 사용했습니다. 필요한 끈의 총길이는 몇 cm인가요?',
                        answer: '70',
                        hint: '가로 방향 한 바퀴 = (10+5)×2 = 30cm, 세로 방향 한 바퀴 = (8+5)×2 = 26cm, 여기에 매듭 14cm를 더합니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="350" height="210">
                                <rect x="100" y="20" width="80" height="50" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
                                <rect x="55" y="70" width="45" height="50" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
                                <rect x="100" y="70" width="80" height="50" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
                                <rect x="180" y="70" width="45" height="50" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
                                <rect x="225" y="70" width="80" height="50" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
                                <rect x="100" y="120" width="80" height="50" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/>
                                <line x1="140" y1="20" x2="140" y2="170" stroke="#EF4444" stroke-width="3.5" stroke-dasharray="6,4"/>
                                <line x1="55" y1="95" x2="305" y2="95" stroke="#EF4444" stroke-width="3.5" stroke-dasharray="6,4"/>
                                <text x="175" y="195" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">가로 10cm · 세로 8cm · 높이 5cm (매듭 14cm)</text>
                            </svg>
                        </div>`
                    }
                ]
            },

            /* -------------------- 3단계: 각기둥·각뿔·원기둥 전개도 (12문항) -------------------- */
            {
                level: 3, title: '3단계', ruleBadge: '각기둥·각뿔·원기둥 전개도 (12문항)',
                problems: [
                    {
                        id: 1, type: 'choice',
                        question: '다음 중 삼각기둥의 펼친그림이 될 수 없는 것은 어느 것인가요?',
                        answer: 3,
                        hint: '두 밑면(삼각형)은 옆면(직사각형)의 위와 아래에 각각 1개씩 반대편에 있어야 합니다.',
                        render: () => {
                            const opts = [
                                { id: 1, svg: `<svg width="160" height="120"><polygon points="60,40 100,40 80,10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="25" y="40" width="35" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="60" y="40" width="40" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="100" y="40" width="35" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><polygon points="60,85 100,85 80,115" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/></svg>` },
                                { id: 2, svg: `<svg width="160" height="120"><polygon points="25,40 60,40 42,10" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/><rect x="25" y="40" width="35" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="60" y="40" width="40" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="100" y="40" width="35" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><polygon points="100,85 135,85 117,115" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2"/></svg>` },
                                { id: 3, svg: `<svg width="160" height="120"><polygon points="25,40 60,40 42,10" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/><polygon points="100,40 135,40 117,10" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/><rect x="25" y="40" width="35" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="60" y="40" width="40" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/><rect x="100" y="40" width="35" height="45" fill="#FEF3C7" stroke="#B45309" stroke-width="2"/></svg>` }
                            ];
                            return `<div class="grid grid-cols-3 gap-3 w-full max-w-2xl">${opts.map(o => `
                                <button onclick="selectSingleChoice(${o.id})" class="net-choice-card p-3 rounded-2xl border-2 flex flex-col items-center gap-1.5 bg-white ${netState.selectedChoice === o.id ? 'border-orange-500 bg-orange-50' : 'border-[#EADBC8]'}">
                                    <span class="px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-[#FAF4E8] text-[#5C4E42]">보기 ${o.id}</span>
                                    ${o.svg}
                                </button>`).join('')}</div>`;
                        }
                    },
                    {
                        id: 2, type: 'text', placeholder: '숫자 입력',
                        question: '칠각기둥의 펼친그림을 그릴 때 필요한 직사각형(옆면)의 개수와 칠각형(밑면)의 개수의 합은 얼마인가요?',
                        answer: '9',
                        hint: '칠각기둥은 밑면이 2개, 옆면이 7개입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 text-center font-jua text-lg text-[#3D352E]">칠각기둥의 면 구성: 밑면(칠각형) + 옆면(직사각형)</div>`
                    },
                    {
                        id: 3, type: 'text', placeholder: '숫자 입력',
                        question: '밑면이 한 변의 길이가 6cm인 정사각형이고, 옆면의 빗변 길이가 10cm인 정사각뿔 펼친그림의 전체 둘레는 몇 cm인가요?',
                        answer: '44',
                        hint: '사각뿔 전개도 바깥 테두리는 밑면의 4변(6×4)과 옆면 바깥 빗변 2개(10×2)로 이루어집니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="260" height="230">
                                <rect x="95" y="80" width="70" height="70" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <polygon points="95,80 165,80 130,15" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="95,150 165,150 130,215" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="95,80 95,150 30,115" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="165,80 165,150 230,115" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <text x="130" y="120" text-anchor="middle" fill="#1E3A8A" font-size="14" font-weight="bold">6cm</text>
                                <text x="180" y="45" fill="#92400E" font-size="13" font-weight="bold">10cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 4, type: 'text', placeholder: '숫자 입력',
                        question: '원기둥의 펼친그림에서 밑면의 반지름이 5cm일 때, 옆면(직사각형)의 가로 길이는 몇 cm인가요? (원주율: 3.14)',
                        answer: '31.4',
                        hint: '옆면의 가로 길이는 밑면인 원의 둘레(원주)와 같습니다. (지름 × 3.14 = 10 × 3.14)',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="320" height="200">
                                <circle cx="160" cy="36" r="26" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <line x1="160" y1="36" x2="186" y2="36" stroke="#DC2626" stroke-width="2.5"/>
                                <text x="173" y="30" text-anchor="middle" fill="#DC2626" font-size="12" font-weight="bold">5cm</text>
                                <rect x="55" y="65" width="210" height="70" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <text x="160" y="105" text-anchor="middle" fill="#92400E" font-size="15" font-weight="900">가로 = ? cm</text>
                                <circle cx="160" cy="164" r="26" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                            </svg>
                        </div>`
                    },
                    {
                        id: 5, type: 'text', placeholder: '숫자 입력',
                        question: '밑면이 세 변의 길이가 3cm, 4cm, 5cm인 직각삼각형이고 높이가 7cm인 삼각기둥 펼친그림에서 옆면 전체의 넓이는 몇 ㎠인가요?',
                        answer: '84',
                        hint: '옆면 전체는 가로가 밑면의 둘레(3+4+5=12cm), 세로가 높이(7cm)인 큰 직사각형입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="320" height="190">
                                <polygon points="100,55 160,55 100,15" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <rect x="55" y="55" width="45" height="80" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="100" y="55" width="60" height="80" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <rect x="160" y="55" width="75" height="80" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="100,135 160,135 100,175" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <text x="35" y="100" text-anchor="middle" fill="#1E293B" font-size="13" font-weight="bold">7cm</text>
                                <text x="130" y="50" text-anchor="middle" fill="#1E3A8A" font-size="12" font-weight="bold">3cm · 4cm · 5cm</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 6, type: 'text', placeholder: '숫자 입력',
                        question: '밑면의 한 변이 5cm, 높이가 8cm인 정육각기둥 펼친그림의 전체 둘레는 몇 cm인가요?',
                        answer: '76',
                        hint: '정육각기둥 전개도의 바깥 테두리는 밑면 변(5cm) 12개와 높이(8cm) 2개로 이루어집니다. (5×12 + 8×2)',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 text-center font-jua text-lg text-[#3D352E]">정육각기둥: 밑면 한 변 5cm · 높이 8cm</div>`
                    },
                    {
                        id: 7, type: 'text', placeholder: '숫자 입력',
                        question: '원기둥 펼친그림에서 옆면의 가로 길이가 36cm일 때, 밑면인 원의 지름은 몇 cm인가요? (원주율: 3)',
                        answer: '12',
                        hint: '원주(36cm) = 지름 × 원주율(3) 이므로 지름 = 36 ÷ 3 입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="320" height="190">
                                <circle cx="160" cy="34" r="24" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
                                <rect x="55" y="62" width="210" height="65" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <text x="160" y="99" text-anchor="middle" fill="#92400E" font-size="15" font-weight="900">가로 = 36cm</text>
                                <circle cx="160" cy="156" r="24" fill="#DCFCE7" stroke="#15803D" stroke-width="2.2"/>
                            </svg>
                        </div>`
                    },
                    {
                        id: 8, type: 'choice',
                        question: '한 밑면과 옆면만 그려진 삼각기둥 펼친그림에서 나머지 한 밑면을 그려 넣을 수 있는 올바른 위치는 어디인가요?',
                        answer: 2,
                        hint: '위쪽 밑면이 붙어 있는 반대편(아래쪽) 변에 합동인 삼각형을 붙여야 합니다.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 위쪽 옆면의 오른쪽 빈칸 (위쪽 밑면과 같은 방향)' },
                                { id: 2, label: '② 아래쪽 변의 밑부분 (위쪽 밑면과 반대 방향)' },
                                { id: 3, label: '③ 옆면의 가장 오른쪽 세로 변 바깥쪽' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5">
                                <svg width="210" height="150" class="bg-white border border-[#EADBC8] rounded-2xl p-2">
                                    <polygon points="75,45 125,45 100,12" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                    <rect x="30" y="45" width="45" height="60" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                    <rect x="75" y="45" width="50" height="60" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                    <rect x="125" y="45" width="45" height="60" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                    <text x="100" y="132" text-anchor="middle" fill="#DC2626" font-size="14" font-weight="bold">? (아래쪽)</text>
                                </svg>
                                <div class="flex flex-col gap-2.5">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="p-3 rounded-2xl border-2 text-left text-sm font-bold transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                                `).join('')}</div>
                            </div>`;
                        }
                    },
                    {
                        id: 9, type: 'text', placeholder: '기호 3개 (예: 가나다)',
                        question: '사각뿔 펼친그림을 접었을 때, 각뿔의 꼭짓점에서 한꺼번에 만나는 점의 기호 3개를 모두 입력하세요.',
                        answerSet: ['ㄱ', 'ㄴ', 'ㄷ'],
                        hint: '네 개의 이등변삼각형 꼭짓점이 모두 한 점으로 모입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">
                            <svg width="260" height="230">
                                <rect x="95" y="80" width="70" height="70" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="2.2"/>
                                <polygon points="95,80 165,80 130,20" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="95,150 165,150 130,210" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="95,80 95,150 35,115" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <polygon points="165,80 165,150 225,115" fill="#FEF3C7" stroke="#B45309" stroke-width="2.2"/>
                                <text x="130" y="15" text-anchor="middle" fill="#DC2626" font-size="15" font-weight="900">ㄱ</text>
                                <text x="235" y="120" fill="#DC2626" font-size="15" font-weight="900">ㄴ</text>
                                <text x="130" y="226" text-anchor="middle" fill="#DC2626" font-size="15" font-weight="900">ㄷ</text>
                                <text x="82" y="76" fill="#2563EB" font-size="14" font-weight="bold">ㄹ</text>
                            </svg>
                        </div>`
                    },
                    {
                        id: 10, type: 'choice',
                        question: '원뿔을 모선을 따라 잘라 펼쳤을 때 나오는 부채꼴의 호의 길이와 항상 같은 부분은 무엇인가요?',
                        answer: 2,
                        hint: '원뿔을 다시 조립할 때 부채꼴의 둥근 호 부분이 밑면의 테두리를 감쌉니다.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 밑면인 원의 지름' },
                                { id: 2, label: '② 밑면인 원의 둘레(원주)' },
                                { id: 3, label: '③ 원뿔의 높이' }
                            ];
                            return `<div class="flex flex-col gap-2.5 w-full max-w-xl">${choices.map(c => `
                                <button onclick="selectSingleChoice(${c.id})" class="p-3.5 rounded-2xl border-2 text-left text-sm font-bold transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                            `).join('')}</div>`;
                        }
                    },
                    {
                        id: 11, type: 'text', placeholder: '숫자 입력',
                        question: '밑면의 반지름이 4cm, 높이가 10cm인 원기둥 펼친그림에서 옆면의 넓이는 몇 ㎠인가요? (원주율: 3)',
                        answer: '240',
                        hint: '옆면의 가로 = 밑면 원주 = 4 × 2 × 3 = 24cm, 세로 = 10cm이므로 넓이는 24 × 10 입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 text-center font-jua text-lg text-[#3D352E]">원기둥: 반지름 4cm · 높이 10cm · 원주율 3</div>`
                    },
                    {
                        id: 12, type: 'text', placeholder: '숫자 입력',
                        question: '오각기둥의 면의 수와 오각뿔의 면의 수의 합은 얼마인가요?',
                        answer: '13',
                        hint: '오각기둥은 7면체, 오각뿔은 6면체입니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 text-center font-jua text-lg text-[#3D352E]">오각기둥의 면의 수 + 오각뿔의 면의 수 = ?</div>`
                    }
                ]
            },

            /* -------------------- 4단계: 방향성·무늬 추론 및 공간 회전 응용 (12문항) -------------------- */
            {
                level: 4, title: '4단계', ruleBadge: '방향성·무늬 추론 및 공간 회전 (12문항)',
                problems: [
                    {
                        id: 1, type: 'text', placeholder: '숫자 입력',
                        question: '마주 보는 면의 눈의 합이 7인 주사위 펼친그림에서 빈칸 [?]에 들어갈 눈의 수는 얼마인가요?',
                        answer: '5',
                        hint: '눈 2가 적힌 면과 한 칸 건너뛰어 마주 보는 면이 [?]입니다. (7 - 2)',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'1'], [0,1,'2'], [1,1,'3'], [2,1,'?','#FDE68A'], [3,1,'4'], [1,2,'6']
                        ], { unit: 56 })}</div>`
                    },
                    {
                        id: 2, type: 'text', placeholder: '숫자 입력',
                        question: '마주 보는 면의 눈의 합이 7인 주사위에서 윗면이 3, 앞면이 1일 때, 주사위를 오른쪽으로 90° 굴리면 바닥에 닿는 눈의 수는 얼마인가요?',
                        answer: '2',
                        hint: '윗면 3, 앞면 1일 때 표준 주사위의 오른쪽 면은 2입니다. 오른쪽으로 90° 굴리면 오른쪽 면이 바닥에 닿습니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 text-center font-jua text-lg text-[#3D352E]">윗면: 3 · 앞면: 1 · 오른쪽 면: 2 → 오른쪽으로 90° 회전</div>`
                    },
                    {
                        id: 3, type: 'choice',
                        question: '펼친그림을 접었을 때, 면 [가]의 화살표(↑)가 위쪽을 향한다면 면 [나]의 화살표는 어느 방향을 가리키나요?',
                        answer: 2,
                        hint: '면 [가]에서 두 칸 떨어진 면 [나]는 입체에서 반대편(뒷면)으로 180도 돌아가게 됩니다.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 위쪽 (↑)' },
                                { id: 2, label: '② 아래쪽 (↓)' },
                                { id: 3, label: '③ 오른쪽 (→)' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5">
                                <div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                                    [1,0,'위'], [0,1,'가 ↑','#DBEAFE'], [1,1,'앞'], [2,1,'나 ?','#FEF3C7'], [3,1,'뒤'], [1,2,'아래']
                                ], { unit: 56 })}</div>
                                <div class="flex flex-col gap-2.5">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="px-5 py-3 rounded-2xl border-2 font-bold text-sm transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                                `).join('')}</div>
                            </div>`;
                        }
                    },
                    {
                        id: 4, type: 'choice',
                        question: '펼친그림의 가운데 4개 면에 가로 띠가 그려져 있습니다. 접었을 때 이 띠 무늬는 정육면체 겉면을 어떻게 두르게 되나요?',
                        answer: 1,
                        hint: '나란히 이어진 4개의 옆면을 둥글게 말아 접으면 띠가 끊어지지 않고 연결됩니다.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 옆면 4개를 끊어짐 없이 한 바퀴 빙 둘러 이어진다.' },
                                { id: 2, label: '② 윗면과 아랫면을 지나 세로로 이어진다.' },
                                { id: 3, label: '③ 중간에서 끊어져 두 줄로 나뉜다.' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5">
                                <div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                                    [1,0], [0,1], [1,1], [2,1], [3,1], [1,2]
                                ], {
                                    unit: 52,
                                    extraSvg: (ox, oy, u) => `<rect x="${ox}" y="${oy + u * 1.35}" width="${u * 4}" height="${u * 0.3}" fill="#EF4444" opacity="0.85"/>`
                                })}</div>
                                <div class="flex flex-col gap-2.5">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="p-3 rounded-2xl border-2 text-left font-bold text-sm transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                                `).join('')}</div>
                            </div>`;
                        }
                    },
                    {
                        id: 5, type: 'choice',
                        question: '색칠된 두 면이 서로 이웃해 있는 펼친그림을 접었을 때 만들어질 수 있는 입체도형은 어느 것인가요?',
                        answer: 1,
                        hint: '색칠된 두 면은 한 모서리를 공유하며 이웃해 있으므로 동시에 두 면이 보일 수 있습니다.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 색칠된 두 면이 한 모서리를 사이에 두고 함께 보이는 모양' },
                                { id: 2, label: '② 색칠된 두 면이 서로 반대편에 있어 절대 동시에 보이지 않는 모양' },
                                { id: 3, label: '③ 색칠된 면이 3개 보이는 모양' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5">
                                <div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                                    [1,0,'','#F97316'], [0,1], [1,1,'','#F97316'], [2,1], [3,1], [1,2]
                                ], { unit: 52 })}</div>
                                <div class="flex flex-col gap-2.5">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="p-3 rounded-2xl border-2 text-left font-bold text-sm transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                                `).join('')}</div>
                            </div>`;
                        }
                    },
                    {
                        id: 6, type: 'text', placeholder: '기호 2개 (예: 가라)',
                        question: '정육면체 펼친그림에서 면 [나]가 앞면, 면 [다]가 오른쪽 면일 때, 위에서 본 면과 아래에서 본 면의 기호 2개를 입력하세요.',
                        answerSet: ['가', '바'],
                        hint: '옆면 줄(나-다-라-마)의 위쪽과 아래쪽에 붙은 두 면이 윗면과 아랫면이 됩니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'가'], [0,1,'나'], [1,1,'다'], [2,1,'라'], [3,1,'마'], [2,2,'바']
                        ], { unit: 56 })}</div>`
                    },
                    {
                        id: 7, type: 'text', placeholder: '면 기호 입력',
                        question: '펼친그림을 접어 면 [가]가 윗면, 면 [나]가 앞면이 되도록 놓은 뒤, 상자를 앞으로 90° 굴리면 윗면에 오는 면의 기호는 무엇인가요?',
                        answer: '라',
                        hint: '앞으로 90° 굴리면 뒷면(나와 마주 보는 면)이 윗면으로 올라옵니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'가'], [0,1,'나'], [1,1,'다'], [2,1,'라'], [3,1,'마'], [1,2,'바']
                        ], { unit: 56 })}</div>`
                    },
                    {
                        id: 8, type: 'text', placeholder: '숫자 입력',
                        question: '가로 4cm, 세로 3cm, 높이 5cm인 직육면체의 한 꼭짓점에서 출발해 겉면을 따라 반대편 꼭짓점까지 가는 최단 경로를 전개도에 그렸을 때, 직각삼각형의 두 변(밑변, 높이) 길이의 합이 가장 작은 경우는 몇 cm인가요?',
                        answer: '12',
                        hint: '세 모서리(4, 3, 5) 중 두 수를 더한 값과 나머지 한 수의 합은 4+3+5 = 12cm로 항상 같습니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl px-6 py-4 text-center font-jua text-lg text-[#3D352E]">직육면체: 가로 4cm · 세로 3cm · 높이 5cm 겉면 최단 거리</div>`
                    },
                    {
                        id: 9, type: 'text', placeholder: '기호 순서 (예: 가나)',
                        question: '펼친그림에서 꼭짓점 ㄱ에서 꼭짓점 ㄴ까지 최단 거리(직선)로 선을 그을 때 지나가는 두 면의 기호를 순서대로 입력하세요.',
                        answer: '가나',
                        hint: '두 면 [가]와 [나]를 가로지르는 대각선 직선이 최단 경로가 됩니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [1,0,'다'], [0,1,'가'], [1,1,'나'], [2,1,'라'], [3,1,'마'], [1,2,'바']
                        ], {
                            unit: 56,
                            extraSvg: (ox, oy, u) => `
                                <circle cx="${ox}" cy="${oy + u}" r="5" fill="#EF4444"/>
                                <text x="${ox - 14}" y="${oy + u + 5}" fill="#DC2626" font-size="15" font-weight="900">ㄱ</text>
                                <circle cx="${ox + u * 2}" cy="${oy + u * 2}" r="5" fill="#2563EB"/>
                                <text x="${ox + u * 2 + 8}" y="${oy + u * 2 + 5}" fill="#2563EB" font-size="15" font-weight="900">ㄴ</text>
                            `
                        })}</div>`
                    },
                    {
                        id: 10, type: 'text', placeholder: '면 기호 입력',
                        question: '정육면체 펼친그림에서 면 [가]와 [마]가 마주 보고, 면 [나]와 [라]가 마주 볼 때, 면 [다]와 마주 보는 면의 기호는 무엇인가요?',
                        answer: '바',
                        hint: '6개의 면이 세 쌍으로 짝지어집니다.',
                        render: () => `<div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                            [0,0,'가'], [1,0,'나'], [1,1,'다'], [2,1,'라'], [2,2,'마'], [3,2,'바']
                        ], { unit: 54 })}</div>`
                    },
                    {
                        id: 11, type: 'choice',
                        question: '삼각기둥의 세 옆면에 대각선 무늬를 이어 그렸을 때, 접었을 때 무늬가 끊어지지 않고 한 바퀴 연결되려면 옆면 전체에 어떤 선이 그려져야 하나요?',
                        answer: 1,
                        hint: '옆면 직사각형 3개를 나란히 펼쳤을 때 왼쪽 끝에서 오른쪽 끝까지 한 번에 이어지는 선을 떠올려 보세요.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 왼쪽 끝에서 오른쪽 끝까지 한 방향으로 이어지는 직선' },
                                { id: 2, label: '② 각 옆면마다 서로 반대 방향으로 엇갈린 선' },
                                { id: 3, label: '③ 밑면 삼각형 내부에만 그려진 선' }
                            ];
                            return `<div class="flex flex-col gap-2.5 w-full max-w-xl">${choices.map(c => `
                                <button onclick="selectSingleChoice(${c.id})" class="p-3.5 rounded-2xl border-2 text-left text-sm font-bold transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                            `).join('')}</div>`;
                        }
                    },
                    {
                        id: 12, type: 'choice',
                        question: '다음 펼친그림을 접었을 때 만들어지는 정육면체를 시계 방향으로 90° 회전해도 변하지 않는 특징은 무엇인가요?',
                        answer: 2,
                        hint: '입체도형을 통째로 회전시키더라도 면과 면 사이의 마주 보는 관계나 이웃하는 관계는 변하지 않습니다.',
                        render: () => {
                            const choices = [
                                { id: 1, label: '① 앞면에 보이는 면의 기호가 항상 같다.' },
                                { id: 2, label: '② 서로 마주 보는 면의 짝(가-라, 나-마, 다-바)은 변하지 않는다.' },
                                { id: 3, label: '③ 바닥에 닿는 면이 항상 고정되어 있다.' }
                            ];
                            return `<div class="flex flex-col md:flex-row items-center gap-5">
                                <div class="bg-white border border-[#EADBC8] rounded-2xl p-4">${renderNetGridSvg([
                                    [1,0,'다'], [0,1,'가'], [1,1,'나'], [2,1,'라'], [3,1,'마'], [1,2,'바']
                                ], { unit: 52 })}</div>
                                <div class="flex flex-col gap-2.5">${choices.map(c => `
                                    <button onclick="selectSingleChoice(${c.id})" class="p-3 rounded-2xl border-2 text-left text-sm font-bold transition ${netState.selectedChoice === c.id ? 'border-orange-500 bg-orange-50 text-orange-900' : 'border-[#EADBC8] bg-white text-[#3D352E]'}">${c.label}</button>
                                `).join('')}</div>
                            </div>`;
                        }
                    }
                ]
            }
        ],
    };
    const counts = Object.fromEntries(Object.entries(data).map(([key, stages]) =>
        [key, stages.map(stage => (stage.problems ?? stage.pieceSets).length)]));
    const total = Object.values(counts).flat().reduce((sum, n) => sum + n, 0);
    function levels(key) {
        return data[key].map(stage => stage.problems ? {
            ...stage, problems: stage.problems.map(item => typeof item === 'function' ? item() : item)
        } : stage);
    }
    function valid(key, id) {
        const match = /^(\d+)-(\d+)$/.exec(String(id));
        return !!match && Number(match[2]) < counts[key]?.[Number(match[1])];
    }
    document.addEventListener('DOMContentLoaded', () => {
        document.querySelectorAll('[data-shape-total]').forEach(el => el.textContent = total);
    });
    return { counts, total, levels, valid };
})();
