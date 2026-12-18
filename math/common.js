/* =========================================================================
 * 생각을 키워요 - 수리 연구소 공통 모듈 (common.js)
 * - 12개 주제 메타데이터 & 진도 저장소 통합
 * - 좌측 사이드바: 짙은 보라(#7C4EC6) & 톤 다운된 라벤더(#F3EEFC) 일관성 적용
 * - 규칙과 전략 모달 (단계 첫 진입 시 자동 오픈 + 좌측 사이드바 버튼)
 * - 1-1 형식 문제 번호 표기 및 학년 표기 제거
 * - 마지막 단계(4단계) 마지막 문제(12번) 완료 모달 [🏠 메인으로] 버튼 지원
 * ========================================================================= */

const MATH_TOPICS_META = [
    {
        id: 1,
        categoryName: "창의 연산",
        title: "고장 난 계산기",
        description: "켜진 숫자와 연산 버튼만 한 번씩 눌러 목표 숫자를 만드는 연산 추리 퍼즐",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "켜진 버튼은 식 하나당 최대 1번만 사용할 수 있어요. 목표 수에 가까운 큰 수부터 먼저 만들어 보세요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "불이 켜진 숫자와 연산 기호 버튼만 사용할 수 있습니다.",
                    "하나의 계산식을 완성할 때 켜진 버튼은 최대 1번씩만 누를 수 있습니다.",
                    "계산기 액정은 입력한 순서대로 차례차례 계산됩니다."
                ],
                tips: [
                    "목표 숫자보다 조금 작거나 큰 수를 먼저 만든 뒤 덧셈·뺄셈으로 미세 조정해 보세요.",
                    "창의 미션이 있는 문항은 서로 다른 두 가지 식을 모두 찾으면 달성됩니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "곱셈과 나눗셈 버튼이 함께 켜지며, 역시 입력 순서대로 계산됩니다.",
                    "버튼 중복 사용 금지 규칙은 동일하게 적용됩니다."
                ],
                tips: [
                    "목표 숫자의 약수를 떠올려 곱셈으로 단숨에 점프하는 전략이 유리합니다.",
                    "나눗셈을 쓰면 큰 수를 작게 줄여 남은 버튼과 조합할 수 있습니다."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "제한된 버튼만으로 목표 숫자를 만들거나 복수의 해답 식을 탐색합니다.",
                    "사용한 버튼 개수를 최소화하는 전략적 사고가 필요합니다."
                ],
                tips: [
                    "거꾸로 생각하기: 목표 숫자에서 마지막 연산을 역산해 출발 숫자를 추리해 보세요."
                ]
            }
        }
    },
    {
        id: 2,
        categoryName: "창의 연산",
        title: "연산 징검다리",
        description: "출발 돌에서 사칙연산 징검다리를 한 번씩 밟으며 건너 목표 숫자에 도달하는 경로 퍼즐",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "상·하·좌·우 및 대각선 8방향 인접 돌을 밟을 수 있으며, 한 번 밟은 돌은 다시 밟을 수 없어요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "출발 돌에서 시작해 상·하·좌·우·대각선(8방향)으로 인접한 돌만 밟아 이동합니다.",
                    "한 번 밟은 징검다리는 다시 밟을 수 없습니다.",
                    "도착 돌에 도달했을 때의 계산 결과가 목표 숫자와 일치해야 합니다."
                ],
                tips: [
                    "도착 돌 바로 직전에 밟아야 할 돌의 연산을 역으로 계산해 보세요."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "연못 크기가 넓어지고 곱셈·뺄셈 징검다리가 섞여 나옵니다.",
                    "방문한 돌은 재방문할 수 없습니다."
                ],
                tips: [
                    "곱셈 돌을 밟는 시점에 따라 값이 크게 달라지므로 순서를 먼저 설계하세요."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "복잡한 경로와 창의 미션(특정 조건 경로 찾기)을 동시에 해결해야 합니다."
                ],
                tips: [
                    "막다른 길에 갇히지 않도록 모서리 돌을 지나는 타이밍을 먼저 정해 보세요."
                ]
            }
        }
    },
    {
        id: 3,
        categoryName: "창의 연산",
        title: "반쪽 피자 조각 가게",
        description: "1/2, 1/4, 1/8 크기의 피자 조각을 주문판에 올려 목표 크기를 빈틈없이 채우기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "1/2은 1/4 두 조각과 같아요! 큰 조각부터 먼저 담고 남은 빈칸을 작은 조각으로 채워 보세요.",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "트레이의 분수 피자 조각을 클릭해 원형 주문 도마에 담습니다.",
                    "손님이 주문한 분수 크기와 정확히 일치하도록 채운 뒤 확인 버튼을 누릅니다."
                ],
                tips: [
                    "가장 큰 조각(1/2)부터 채울 수 있는지 먼저 확인하면 실수를 줄일 수 있습니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "1/3, 1/6 등 다양한 분모의 조각과 1판이 넘는 대분수 주문이 등장합니다."
                ],
                tips: [
                    "서로 다른 크기의 조각을 묶어 1/2이나 1판을 먼저 만들어 보세요."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "주어진 조각 조합 조건을 지키면서 여러 가지 레시피를 완성합니다."
                ],
                tips: [
                    "분모를 가장 작은 단위로 통일해 몇 칸이 필요한지 세어 보면 쉽습니다."
                ]
            }
        }
    },
    {
        id: 4,
        categoryName: "논리 수 추리",
        title: "덧셈 피라미드",
        description: "아래 칸 두 수의 합이 위 칸이 되는 피라미드에서 빈칸 완성하기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "왼쪽 아래 + 오른쪽 아래 = 바로 위 칸! 이미 채워진 두 칸이 맞닿은 곳부터 공략하세요.",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "바로 아래에 맞닿은 두 칸의 합이 위 칸의 숫자와 같아야 합니다.",
                    "고정된 힌트 숫자는 바꿀 수 없으며, 빈칸에 알맞은 자연수를 입력합니다."
                ],
                tips: [
                    "위 칸과 한쪽 아래 칸을 알면 뺄셈으로 나머지 아래 칸을 바로 구할 수 있습니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "4층 피라미드로 확장되며, 중간 연결 칸이 비어 있는 문제가 출제됩니다."
                ],
                tips: [
                    "가운데 바닥 칸은 양쪽 위 칸에 두 번 더해진다는 성질을 활용해 보세요."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "서로 다른 자연수 조건이나 꼭대기 목표값을 만족하는 피라미드를 설계합니다."
                ],
                tips: [
                    "바닥 줄의 합과 꼭대기 수의 관계를 비교해 후보 숫자를 좁혀 보세요."
                ]
            }
        }
    },
    {
        id: 5,
        categoryName: "탐구 기계",
        title: "비밀 계산 기계",
        description: "기계에 숫자를 투입해 나오는 결과를 관찰하고 숨겨진 연산 규칙을 추리하는 실험",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "기존 단서 표에서 입력과 출력의 차이나 배수 관계를 먼저 비교해 보세요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "기계는 들어온 숫자에 항상 똑같은 한 가지 연산 규칙을 적용해 내보냅니다.",
                    "관찰 기록표의 단서를 분석해 물음표(?)에 들어갈 출력값을 맞혀 보세요."
                ],
                tips: [
                    "출력이 입력보다 항상 일정한 수만큼 크거나 작은지 뺄셈으로 먼저 확인하세요."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "곱셈 후 덧셈·뺄셈이 결합된 2단계 변환 규칙이 등장합니다."
                ],
                tips: [
                    "입력이 1 커질 때 출력이 얼마씩 변하는지 살펴보면 곱해진 수를 알 수 있습니다."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "제한된 실험 횟수 안에 직접 숫자를 넣어 규칙을 밝혀내고 역산합니다."
                ],
                tips: [
                    "0, 1, 10처럼 계산하기 쉬운 기준 숫자를 투입해 규칙을 깔끔하게 드러내세요."
                ]
            }
        }
    },
    {
        id: 6,
        categoryName: "논리 수 추리",
        title: "수수께끼 블록 저울",
        description: "저울 위에 올라간 입체 블록들의 무게를 비교해 각 블록 1개의 무게를 구하는 논리 추리",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "두 저울에서 똑같이 올라간 블록을 함께 덜어내면 남은 블록의 무게 차이가 바로 드러나요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "같은 모양의 블록은 모두 무게가 같습니다.",
                    "두 저울의 전체 무게 단서를 비교해 각 블록 1개의 무게(자연수)를 구합니다."
                ],
                tips: [
                    "저울 1과 저울 2에서 겹치는 블록 묶음을 지우면 블록 1개의 무게가 바로 나옵니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "블록 종류가 3가지로 늘어나며 저울 3개를 차례로 비교해야 합니다."
                ],
                tips: [
                    "블록 종류가 가장 적은 저울 쌍부터 두 개씩 짝지어 소거해 나가세요."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "전체 합을 이용하거나 저울 눈금을 역으로 추리하는 심화 문제입니다."
                ],
                tips: [
                    "세 저울의 무게를 모두 더하면 모든 블록이 똑같은 개수씩 묶이는지 확인해 보세요."
                ]
            }
        }
    },
    {
        id: 7,
        categoryName: "논리 수 추리",
        title: "황금비율 마법삼각형",
        description: "삼각형 변 위의 원에 주어진 수를 한 번씩 넣어 세 변의 합이 모두 같아지게 만들기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "세 꼭짓점의 숫자는 양쪽 두 변에 두 번씩 더해져요! 꼭짓점부터 정하면 훨씬 쉬워집니다.",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "숫자 타일을 한 번씩만 사용해 빈 원을 모두 채웁니다.",
                    "삼각형의 왼쪽 변, 오른쪽 변, 바닥 변에 놓인 세 수의 합이 모두 같아야 합니다."
                ],
                tips: [
                    "목표 변의 합에서 이미 채워진 두 숫자를 빼면 나머지 한 칸의 숫자가 결정됩니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "목표 변의 합이 숨겨져 있거나 9칸 마법삼각형으로 확장됩니다."
                ],
                tips: [
                    "가장 큰 숫자들과 가장 작은 숫자들을 꼭짓점에 배치해 변의 합 균형을 맞춰 보세요."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "주어진 수 집합으로 가능한 최소 합 또는 최대 합 마법삼각형을 완성합니다."
                ],
                tips: [
                    "세 변의 합 × 3 = 전체 숫자의 합 + 꼭짓점 세 수의 합 공식을 떠올려 보세요."
                ]
            }
        }
    },
    {
        id: 8,
        categoryName: "논리 수 추리",
        title: "세 꼭짓점의 비밀",
        description: "꼭짓점 사이의 네모에 양쪽 두 수의 합 또는 차가 적혀 있을 때 세 꼭짓점 수 추리하기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "변 가운데 네모에 '합'이 적히면 두 꼭짓점을 더한 값, '차'가 적히면 큰 수에서 작은 수를 뺀 값이에요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "각 변의 네모 단서는 양 끝 두 꼭짓점 숫자의 합(+) 또는 차(-)를 나타냅니다.",
                    "세 꼭짓점에 알맞은 자연수를 모두 채워 넣으세요."
                ],
                tips: [
                    "이미 숫자가 공개된 꼭짓점과 연결된 변부터 계산하면 나머지 꼭짓점이 연쇄적으로 풀립니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "세 꼭짓점이 모두 가려져 있고 변의 합 단서 3개만 주어집니다."
                ],
                tips: [
                    "세 변의 합을 모두 더하면 (가 + 나 + 다)의 정확히 2배가 됩니다!"
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "합(+) 단서와 차(-) 단서가 함께 섞여 있는 복합 추리 문제입니다."
                ],
                tips: [
                    "두 수의 합과 차를 알 때, (합 + 차) ÷ 2 = 큰 수라는 성질을 활용해 보세요."
                ]
            }
        }
    },
    {
        id: 9,
        categoryName: "탐구 기계",
        title: "가나다 판별기",
        description: "세 수의 통과(○)·탈락(×) 기록을 보고 숨은 공식을 찾아 새로운 조합을 판별하기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "통과(○)한 줄에서 가, 나, 다 세 숫자가 어떤 연산으로 연결되는지 먼저 규칙을 세워 보세요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "판별 기록표의 통과(○) 조합은 모두 공통된 하나의 수식을 만족합니다.",
                    "숨은 식을 완성하고 새 조합이 통과할지 탈락할지 판별하세요."
                ],
                tips: [
                    "탈락(×)한 반례 줄을 보면 내가 세운 식이 맞는지 바로 검증할 수 있습니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "곱셈이나 괄호가 포함된 관계식과 빈칸 숫자 채우기 문제가 출제됩니다."
                ],
                tips: [
                    "다의 값이 가, 나보다 훨씬 크다면 곱셈 연산이 들어갔을 가능성이 높습니다."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "숨은 규칙을 만족하는 나만의 새로운 통과 조합을 직접 설계합니다."
                ],
                tips: [
                    "기존 기록표에 이미 나온 숫자 조합과 겹치지 않는 새로운 수를 입력해 보세요."
                ]
            }
        }
    },
    {
        id: 10,
        categoryName: "탐구 기계",
        title: "네모 창문 숫자 암호",
        description: "창문 안의 수와 바깥 원 숫자 사이의 공통 연산 규칙을 발견해 빈칸 채우기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "창문 테두리의 두 칸과 바깥 원 하나가 한 줄로 연결되어 네 방향 모두 같은 규칙을 따릅니다!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "창문의 네 방향(위, 오른쪽, 아래, 왼쪽) 줄에는 모두 동일한 1가지 연산 규칙이 적용됩니다.",
                    "알맞은 규칙을 고르고 물음표(?) 칸에 들어갈 숫자를 입력하세요."
                ],
                tips: [
                    "이미 숫자가 모두 채워진 세 방향에서 규칙이 100% 성립하는지 먼저 대입해 보세요."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "규칙 보기가 사라지고 창문 안쪽 칸이 비어 있어 역산이 필요합니다."
                ],
                tips: [
                    "바깥 원 숫자와 인접한 두 칸의 합·차·곱을 차례로 비교해 공통 규칙을 찾으세요."
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "3×3 창문으로 확장되며 대각선이나 모서리 규칙까지 추리합니다."
                ],
                tips: [
                    "마주 보는 변의 규칙을 비교하면 계산 방향(시계 방향/안에서 밖)을 쉽게 파악할 수 있습니다."
                ]
            }
        }
    },
    {
        id: 11,
        categoryName: "논리 수 추리",
        title: "수배열 마방진",
        description: "가로·세로·대각선 줄의 합 또는 곱이 모두 같아지도록 빈칸에 알맞은 수를 배열하는 추리",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "빈칸이 딱 1개만 남은 가로줄·세로줄·대각선 줄을 먼저 찾으면 바로 정답을 채울 수 있어요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "모든 가로줄, 세로줄, 두 대각선에 놓인 숫자의 합이 기준 마법의 합과 같아야 합니다.",
                    "빈칸(?)을 눌러 알맞은 숫자를 입력하세요."
                ],
                tips: [
                    "숫자 2개가 이미 채워진 줄부터 하나씩 공략하면 막힘없이 풀립니다."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "마법의 합이 주어지지 않으므로 완성된 한 줄을 찾아 스스로 기준 합을 구해야 합니다."
                ],
                tips: [
                    "3×3 마방진에서는 항상 (가운데 칸 × 3) = 마법의 합이 성립합니다!"
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "곱셈 마방진 또는 4×4 마방진 등 고난도 배열 규칙이 등장합니다."
                ],
                tips: [
                    "두 줄이 교차하는 모서리 칸을 기준으로 양쪽 줄의 나머지 합이 같다는 점을 이용하세요."
                ]
            }
        }
    },
    {
        id: 12,
        categoryName: "논리 수 추리",
        title: "비밀 금고의 자물쇠",
        description: "단서 카드의 [자리 일치]와 [숫자만 일치] 힌트를 교차 검증해 금고 비밀번호를 해독하기",
        stages: [12, 12, 12, 12],
        completed: [0, 0, 0, 0],
        locked: false,
        tip: "[모두 불일치] 카드에 나온 숫자부터 오른쪽 메모 패드에서 X 표시로 소거하면 후보가 확 줄어들어요!",
        strategies: {
            1: {
                title: "1단계: 기초 탐색 · 규칙과 전략",
                rules: [
                    "🟢 자리 일치: 숫자와 위치가 모두 정답과 같습니다.",
                    "🟡 숫자만 일치: 정답에 포함된 숫자지만 다른 자리에 있습니다.",
                    "단서를 모두 만족하는 비밀번호를 다이얼에 맞추세요."
                ],
                tips: [
                    "1) [모두 불일치] 숫자를 소거하고, 2) [자리 일치] 개수가 많은 카드끼리 같은 위치의 숫자를 비교하세요."
                ]
            },
            2: {
                title: "2단계: 구조 확장 · 규칙과 전략",
                rules: [
                    "단서 카드의 조합이 더 정교해지며 [숫자만 일치] 힌트를 교차해 자리를 바꿔야 합니다."
                ],
                tips: [
                    "같은 숫자가 두 카드에서 서로 다른 자리에 있고 모두 [숫자만 일치]라면, 남은 세 번째 자리가 그 숫자의 위치입니다!"
                ]
            },
            3: {
                title: "3단계: 창의 심화 · 규칙과 전략",
                rules: [
                    "4자리 금고 자물쇠로 확장되며 복합 소거 논리가 필요합니다."
                ],
                tips: [
                    "메모 패드(1회 클릭: X 제외, 2회 클릭: ★ 후보)를 적극 활용해 확정된 자리부터 고정하세요."
                ]
            }
        }
    }
];

const MATH_STORAGE_KEY = Journal.scope("math_lab_platform_v5_225_grade3");
const MATH_STAGE_NAMES = ["1단계","2단계","3단계","4단계"];

window.MathLabCommon = {
    topics: MATH_TOPICS_META,
    storageKey: MATH_STORAGE_KEY,
    stageNames: MATH_STAGE_NAMES,

    loadProgress() {
        try {
            const raw = localStorage.getItem(MATH_STORAGE_KEY);
            if (!raw) return null;
            const parsed = JSON.parse(raw);
            if (parsed.completedByTopic) {
                MATH_TOPICS_META.forEach(t => {
                    if (Array.isArray(parsed.completedByTopic[t.id])) {
                        t.completed = parsed.completedByTopic[t.id].slice(0, 4);
                    }
                    if (typeof parsed.lockedByTopic?.[t.id] === "boolean") {
                        t.locked = parsed.lockedByTopic[t.id];
                    }
                });
            }
            return parsed;
        } catch (e) {
            return null;
        }
    },

    getTopicMeta(topicId) {
        return MATH_TOPICS_META.find(t => t.id === Number(topicId)) || MATH_TOPICS_META[0];
    },

    formatProblemCode(stageNum, problemIndexZeroBased) {
        return `${Number(stageNum) || 1}-${(Number(problemIndexZeroBased) || 0) + 1}`;
    },

    stripGradeLabels(root = document.body) {
        if (!root) return;
        const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null);
        let node;
        while ((node = walker.nextNode())) {
            if (/[1-6]\s*학년(\s*(수준|과정|용|필수|심화))?/g.test(node.nodeValue)) {
                node.nodeValue = node.nodeValue
                    .replace(/\(?\s*[1-6]\s*학년(\s*(수준|과정|용|필수|심화))?\s*\)?/g, "")
                    .replace(/\s{2,}/g, " ");
            }
        }
    },

    renderHeader() {
        const header = document.getElementById("lab-common-header");
        if (!header) return;
        let totalDone = 0;
        let totalAll = 0;
        MATH_TOPICS_META.forEach(t => {
            totalDone += t.completed.reduce((a, b) => a + b, 0);
            totalAll += t.stages.reduce((a, b) => a + b, 0);
        });

        header.innerHTML = `
            <div class="lab-header-left">
                <button type="button" class="lab-brand-btn" onclick="MathLabCommon.goHome()">
                    <span class="lab-brand-icon">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="11" cy="11" r="7"/>
                            <line x1="20" y1="20" x2="16.2" y2="16.2"/>
                            <path d="M8.5 11h5M11 8.5v5"/>
                        </svg>
                    </span>
                    <span>생각을 키워요</span>
                </button>
                <span class="lab-module-badge">수리 연구소</span>
            </div>
            <div class="lab-header-right">
                <span id="student-profile-badge" class="hidden" style="font-size:12px;font-weight:800;padding:4px 10px;border-radius:999px;background:#F3EEFC;color:#643AA8;border:1px solid #D4C4F0;">🎒 연구원</span>
                <button type="button" id="btn-teacher-center" style="display:none" class="lab-teacher-btn" onclick="MathLabCommon.goTeacherCenter()">
                    <span>💼</span><span>교사 관리</span>
                </button>
                <div class="lab-total-pill">
                    <span style="color:#F59E0B;">★</span>
                    <span>완료</span>
                    <strong id="totalCompletedCount" style="color:#7C4EC6;font-weight:900;">${totalDone}</strong>
                    <span>/ ${totalAll}</span>
                </div>
            </div>
        `;
    },

    renderSidebar(options) {
        const {
            topicId,
            currentStage = 1,
            currentIndex = 0,
            solvedMap = {},
            allowedStages = [1, 2, 3, 4],
            onSelectStage,
            onSelectProblem
        } = options;

        const sidebar = document.getElementById("lab-common-sidebar");
        if (!sidebar) return;

        const meta = this.getTopicMeta(topicId);
        const stageIdx = currentStage - 1;
        const stageTotal = meta.stages[stageIdx] || 12;
        const stageDone = meta.completed[stageIdx] || 0;

        const stageTabsHtml = [1, 2, 3, 4].map(st => {
            const isAllowed = allowedStages.includes(st);
            const isActive = st === currentStage;
            return `<button type="button"
                class="stage-tab-btn ${isActive ? "active" : ""} ${!isAllowed ? "locked" : ""}"
                data-stage="${st}"
                ${!isAllowed ? "disabled" : ""}>${st}단계</button>`;
        }).join("");

        const gridBtnsHtml = Array.from({ length: stageTotal }, (_, idx) => {
            const key = `${currentStage}-${idx}`;
            const isSolved = !!solvedMap[key];
            const isActive = idx === currentIndex;
            return `<button type="button"
                class="problem-num-btn ${isSolved ? "solved" : ""} ${isActive ? "active" : ""}"
                data-index="${idx}">${idx + 1}</button>`;
        }).join("");

        sidebar.innerHTML = `
            <div class="sidebar-top-group">
                <button type="button" class="btn-back-home" onclick="MathLabCommon.goHome()">← 메인으로</button>

                <div class="topic-title-row">
                    <span class="topic-num-badge">주제 ${meta.id}</span>
                    <h1 class="topic-main-title">${meta.title}</h1>
                </div>

                <div>
                    <div class="stage-tabs-header">
                        <span>단계 선택</span>
                        <span style="color:#7C4EC6;font-weight:900;">${stageDone} / ${stageTotal} 완료</span>
                    </div>
                    <div class="stage-tabs-bar">${stageTabsHtml}</div>
                </div>

                <button type="button" class="btn-rule-strategy" onclick="MathLabCommon.openStrategyModal(${meta.id}, ${currentStage})">
                    <span>📖</span>
                    <span>규칙과 전략</span>
                </button>

                <div>
                    <div class="problem-grid-header">
                        <span>${currentStage}단계:</span>
                        <span style="padding:2px 8px;border-radius:999px;background:#F3EEFC;border:1px solid #D4C4F0;color:#643AA8;font-size:10px;">★ 창의 미션 달성</span>
                    </div>
                    <div class="problem-num-grid">${gridBtnsHtml}</div>
                </div>
            </div>

            <div class="sidebar-bottom-group">
                <div class="compact-tip-box">
                    <div class="compact-tip-title"><span>💡</span><span>탐구 포인트</span></div>
                    <div>${meta.tip}</div>
                </div>
            </div>
        `;

        sidebar.querySelectorAll(".stage-tab-btn:not(.locked)").forEach(btn => {
            btn.addEventListener("click", () => {
                const st = Number(btn.dataset.stage);
                if (typeof onSelectStage === "function") onSelectStage(st);
                this.maybeAutoOpenStrategyModal(meta.id, st);
            });
        });

        sidebar.querySelectorAll(".problem-num-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const idx = Number(btn.dataset.index);
                if (typeof onSelectProblem === "function") onSelectProblem(idx);
            });
        });
    },

    ensureModalsExist() {
        if (!document.getElementById("lab-strategy-modal")) {
            const modalEl = document.createElement("div");
            modalEl.id = "lab-strategy-modal";
            modalEl.className = "lab-modal-backdrop hidden";
            modalEl.innerHTML = `
                <div class="lab-modal-box">
                    <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:12px;">
                        <div style="display:flex;align-items:center;gap:8px;">
                            <span style="font-size:22px;">📖</span>
                            <h3 id="strategy-modal-title" style="margin:0;font-size:18px;font-weight:900;color:#2D2A32;">규칙과 전략</h3>
                        </div>
                        <button type="button" onclick="MathLabCommon.closeStrategyModal()"
                            style="width:32px;height:32px;border-radius:10px;border:1px solid #D4C4F0;background:#F3EEFC;color:#643AA8;font-weight:900;cursor:pointer;">✕</button>
                    </div>
                    <div id="strategy-modal-body" style="display:flex;flex-direction:column;gap:12px;font-size:13px;line-height:1.55;color:#3A3444;"></div>
                    <button type="button" onclick="MathLabCommon.closeStrategyModal()"
                        style="margin-top:16px;width:100%;padding:11px;border-radius:14px;background:#7C4EC6;border:1px solid #643AA8;color:#FFFFFF;font-size:14px;font-weight:900;cursor:pointer;">
                        ✨ 전략 확인 완료 · 도전 시작!
                    </button>
                </div>
            `;
            document.body.appendChild(modalEl);
        }

        if (!document.getElementById("lab-complete-modal")) {
            const compEl = document.createElement("div");
            compEl.id = "lab-complete-modal";
            compEl.className = "lab-modal-backdrop hidden";
            compEl.innerHTML = `
                <div class="lab-modal-box" style="text-align:center;">
                    <div id="complete-modal-emoji" style="font-size:44px;margin-bottom:6px;">🎉</div>
                    <h3 id="complete-modal-title" style="margin:0 0 6px 0;font-size:20px;font-weight:900;color:#2D2A32;">문제를 해결했어요!</h3>
                    <p id="complete-modal-desc" style="margin:0 0 10px 0;font-size:13px;color:#5C5566;line-height:1.5;"></p>
                    <div id="complete-modal-sub" class="hidden" style="margin:0 0 14px 0;padding:8px 12px;border-radius:12px;background:#F3EEFC;border:1px solid #D4C4F0;font-size:12px;font-weight:800;color:#643AA8;"></div>
                    <div id="complete-modal-actions" style="display:flex;gap:8px;justify-content:center;margin-top:14px;"></div>
                </div>
            `;
            document.body.appendChild(compEl);
        }
    },

    openStrategyModal(topicId, stageNum = 1) {
        this.ensureModalsExist();
        const meta = this.getTopicMeta(topicId);
        const stInfo = (meta.strategies && meta.strategies[stageNum]) || {
            title: `${stageNum}단계 · 규칙과 전략`,
            rules: [meta.description],
            tips: [meta.tip]
        };

        document.getElementById("strategy-modal-title").textContent = `${meta.title} · ${stInfo.title}`;
        document.getElementById("strategy-modal-body").innerHTML = `
            <div style="background:#F3EEFC;border:1px solid #D4C4F0;border-radius:14px;padding:12px 14px;">
                <div style="font-weight:900;color:#643AA8;margin-bottom:6px;">📌 기본 규칙</div>
                <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
                    ${stInfo.rules.map(r => `<li>${r}</li>`).join("")}
                </ul>
            </div>
            <div style="background:#FEF9E6;border:1px solid #E8C568;border-radius:14px;padding:12px 14px;">
                <div style="font-weight:900;color:#5E420A;margin-bottom:6px;">💡 연구원 필승 전략</div>
                <ul style="margin:0;padding-left:18px;display:flex;flex-direction:column;gap:4px;">
                    ${stInfo.tips.map(t => `<li>${t}</li>`).join("")}
                </ul>
            </div>
        `;
        Study.guide(stageNum-1);
        document.getElementById("lab-strategy-modal").classList.remove("hidden");
    },

    closeStrategyModal() {
        const el = document.getElementById("lab-strategy-modal");
        if (el) el.classList.add("hidden");
    },

    maybeAutoOpenStrategyModal(topicId, stageNum = 1) {
        const seenKey = `math_lab_strategy48_seen_${topicId}_s${stageNum}`;
        try {
            if (!sessionStorage.getItem(seenKey)) {
                sessionStorage.setItem(seenKey, "1");
                this.openStrategyModal(topicId, stageNum);
            }
        } catch (e) {
            this.openStrategyModal(topicId, stageNum);
        }
    },

    showSolveCompleteModal({ topicId, stageNum, problemIndex, totalInStage = 12, totalStages = 4, message, subText, onNext }) {
        this.ensureModalsExist();
        const isLastProblemInStage = problemIndex >= totalInStage - 1;
        const isFinalProblemOfTopic = stageNum >= totalStages && isLastProblemInStage;

        const emojiEl = document.getElementById("complete-modal-emoji");
        const titleEl = document.getElementById("complete-modal-title");
        const descEl = document.getElementById("complete-modal-desc");
        const subEl = document.getElementById("complete-modal-sub");
        const actionsEl = document.getElementById("complete-modal-actions");

        const code = this.formatProblemCode(stageNum, problemIndex);
        if (subText) {
            subEl.textContent = subText;
            subEl.classList.remove("hidden");
        } else {
            subEl.classList.add("hidden");
        }

        const urlParams = new URLSearchParams(window.location.search);
        const isStuMode = urlParams.get("mode") === "student";
        const allowedRaw = urlParams.get("levels");
        const allowedList = isStuMode && allowedRaw ? allowedRaw.split(",").map(Number).filter(n => !isNaN(n)) : null;
        const isLastAllowedStage = allowedList ? stageNum >= allowedList[allowedList.length - 1] : stageNum >= totalStages;
        const solved = this.loadProgress()?.['t'+topicId]?.solvedMap || {};
        const missing = Array.from({length:48},(_,i)=>[1+Math.floor(i/12),i%12]).find(([l,p])=>!solved[l+'-'+p]);
        const isActuallyFinal = isStuMode ? isLastProblemInStage && isLastAllowedStage : !missing;
        if(!isStuMode && missing && isFinalProblemOfTopic)onNext=()=>window['selectT'+topicId+'Problem'](...missing);

        if (isActuallyFinal) {
            emojiEl.textContent = "🏆";
            titleEl.textContent = `${isStuMode ? code+' 해결 성공!' : '축하합니다! 48문항 연구 완료!'}`;
            descEl.textContent = message || (isStuMode ? "배정된 과제를 모두 해결했습니다! 다음 수업을 선택해 계속 탐험해 보세요." : "모든 단계의 마지막 문제까지 완벽하게 해결했습니다.");
            actionsEl.innerHTML = `
                <button type="button" id="btn-modal-close-stay"
                    style="flex:1;padding:11px 14px;border-radius:13px;background:#FAF6EE;border:1px solid #E5DAC3;color:#544630;font-size:13px;font-weight:800;cursor:pointer;">
                    머무르기
                </button>
                <button type="button" id="btn-modal-go-home"
                    style="flex:1.4;padding:11px 16px;border-radius:13px;background:#7C4EC6;border:1px solid #643AA8;color:#FFFFFF;font-size:14px;font-weight:900;cursor:pointer;">
                    ${isStuMode ? "📚 다음 수업 선택" : "🏠 메인으로"}
                </button>
            `;
            document.getElementById("btn-modal-close-stay").onclick = () => {
                document.getElementById("lab-complete-modal").classList.add("hidden");
            };
            document.getElementById("btn-modal-go-home").onclick = () => {
                if (isStuMode) {
                    const d = urlParams.get("date") || "";
                    window.location.href = d ? `../index.html?today=${encodeURIComponent(d)}` : "../index.html";
                } else {
                    this.goHome();
                }
            };
        } else {
            emojiEl.textContent = "🎉";
            titleEl.textContent = `${code} 해결 성공!`;
            descEl.textContent = message || "정확한 추리로 문제를 해결했어요! 다음 문제에도 도전해 볼까요?";
            actionsEl.innerHTML = `
                <button type="button" id="btn-modal-close-stay"
                    style="flex:1;padding:11px 14px;border-radius:13px;background:#FAF6EE;border:1px solid #E5DAC3;color:#544630;font-size:13px;font-weight:800;cursor:pointer;">
                    현재 화면 보기
                </button>
                <button type="button" id="btn-modal-next-prob"
                    style="flex:1.4;padding:11px 16px;border-radius:13px;background:#7C4EC6;border:1px solid #643AA8;color:#FFFFFF;font-size:14px;font-weight:900;cursor:pointer;">
                    다음 문제로 →
                </button>
            `;
            document.getElementById("btn-modal-close-stay").onclick = () => {
                document.getElementById("lab-complete-modal").classList.add("hidden");
            };
            document.getElementById("btn-modal-next-prob").onclick = () => {
                document.getElementById("lab-complete-modal").classList.add("hidden");
                if (typeof onNext === "function") onNext();
            };
        }

        Study.success(actionsEl);
        document.getElementById("lab-complete-modal").classList.remove("hidden");
    },

    goHome() {
        const params = new URLSearchParams(window.location.search);
        if (params.get("mode") === "student") {
            alert("선생님이 배정한 수업 모드에서는 메인 화면으로 이동할 수 없습니다.");
            return;
        }
        window.location.href = "home.html";
    },

    goTeacherCenter() {
        window.location.href = "home.html?openTeacher=1";
    },

    initTopicPage(config) {
        this.loadProgress();
        this.renderHeader(config.topicId);
        this.renderSidebar(config);
        this.stripGradeLabels(document.body);
        this.maybeAutoOpenStrategyModal(config.topicId, config.currentStage || 1);
    }
};


// 통합 교무실 실시간 모니터링 및 구글 시트 날짜별 탭 연동 모듈
(function() {
  const MATH_LOGS_KEY = "math_lab_logs_v1";
  const MATH_GAS_KEY = "math_lab_gas_url_v1";
  const ACTIVE_STUDENT_KEY = "thinking_series_student_num_v1";
  const params = new URLSearchParams(window.location.search);

  function getSid() {
    return params.get("sid") || localStorage.getItem(ACTIVE_STUDENT_KEY) || "자유학습";
  }
  function getDateStr() {
    return params.get("date") || params.get("class") || new Date().toISOString().slice(0, 10);
  }
  function getGasUrl() {
    return params.get("gas") || localStorage.getItem(MATH_GAS_KEY) || "";
  }

  window.MathLabTelemetry = {
    record(topicId, stageNum, problemIdx, status = "solving", extra = {}) {
      if(Journal.free) return;
      const meta = MathLabCommon.getTopicMeta(topicId);
      const sid = getSid();
      const dateStr = getDateStr();
      const key = `${sid}|${dateStr}|math_${topicId}|${stageNum - 1}|${problemIdx}`;
      let logs = [];
      try { logs = JSON.parse(localStorage.getItem(MATH_LOGS_KEY) || "[]"); } catch (e) {}
      const idx = logs.findIndex(item => item.key === key);
      const prev = idx !== -1 ? logs[idx] : { attempts: 0, resets: 0, hints: 0, elapsedSec: 0 };
      const nowStr = new Date().toTimeString().slice(0, 8);

      const attempts = extra.attempts !== undefined ? extra.attempts : (prev.attempts + (extra.incAttempt ? 1 : 0));
      const hints = extra.hints !== undefined ? extra.hints : (prev.hints + (extra.incHint ? 1 : 0));
      const resets = extra.resets !== undefined ? extra.resets : (prev.resets + (extra.incReset ? 1 : 0));
      const finalStatus = status === "done" ? "done" : ((attempts >= 5 || hints >= 2) ? "help" : "solving");

      const rec = {
        key,
        date: dateStr,
        series: "math",
        studentId: sid,
        studentName: `${sid}번`,
        className: dateStr,
        topicId: `math_${topicId}`,
        topicTitle: meta.title,
        levelIdx: stageNum - 1,
        levelTitle: `${stageNum}단계`,
        problemIdx,
        problemNum: problemIdx + 1,
        status: finalStatus,
        attempts,
        resets,
        hints,
        elapsedSec: prev.elapsedSec || 0,
        updatedAt: nowStr
      };

      if (idx !== -1) logs[idx] = rec;
      else logs.push(rec);
      try { localStorage.setItem(MATH_LOGS_KEY, JSON.stringify(logs)); } catch (e) {}

      const gasUrl = getGasUrl();
      if (gasUrl && gasUrl.startsWith("http")) {
        fetch(gasUrl, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({ action: "upsert", record: rec })
        }).catch(() => {});
      }
    }
  };

  // Wrap showSolveCompleteModal to automatically log completion
  const origModal = MathLabCommon.showSolveCompleteModal.bind(MathLabCommon);
  MathLabCommon.showSolveCompleteModal = function(opts) {
    if (opts && opts.topicId) {
      Journal.event("solved"); window.MathLabTelemetry.record(opts.topicId, opts.stageNum || 1, opts.problemIndex || 0, "done", { incAttempt: true });
    }
    return origModal(opts);
  };
})();
