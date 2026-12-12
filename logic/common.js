// common.js - 12개 주제 공통 레이아웃 및 로직 모듈 (최종 확정본)
const STORAGE_KEY = "logic_detective_progress_v1";

// 12개 주제 공통 메타데이터 및 단계별 규칙 & 필승 전략 (학년 표기 100% 제거)
const TOPICS_META = [
  {
    id: 1,
    title: "구슬 채우기",
    tip: "숫자가 칸 수와 같으면 그 줄은 모두 구슬, 0이면 모두 빈칸이에요!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "가로·세로 숫자 단서에 맞게 빈칸에 구슬을 채우세요. (3×3 격자)",
        guideTitle: "1단계 · 구슬 채우기 기본 규칙",
        guideRule: "격자 위쪽과 왼쪽에 적힌 숫자는 그 세로줄과 가로줄에 들어갈 구슬의 총 개수입니다. 이미 놓인 회색 구슬(힌트)은 움직일 수 없습니다.",
        guideStrategy: "숫자가 '3'이면 그 줄의 3칸이 모두 구슬이고, '0'이면 모두 빈칸입니다. 꽉 찬 줄과 빈 줄부터 먼저 확정하세요!"
      },
      {
        name: "2단계", count: 12,
        mission: "가로·세로 숫자 단서에 맞게 빈칸에 구슬을 채우세요. (4×4 격자)",
        guideTitle: "2단계 · 교차 소거 추리",
        guideRule: "4×4 격자에서 가로·세로 숫자 단서를 모두 만족하도록 구슬을 배치하세요.",
        guideStrategy: "힌트 구슬을 포함해 이미 목표 개수만큼 구슬이 채워진 줄의 나머지 빈칸은 모두 구슬이 들어갈 수 없는 자리입니다."
      },
      {
        name: "3단계", count: 12,
        mission: "적은 힌트 또는 숫자 단서만으로 구슬을 채우세요. (4×4 격자)",
        guideTitle: "3단계 · 조건 연립 추리",
        guideRule: "힌트 구슬이 거의 없거나 전혀 없는 상태에서 가로·세로 숫자 합만 보고 추리합니다.",
        guideStrategy: "가장 큰 숫자(4 또는 3)가 있는 줄과 가장 작은 숫자(0 또는 1)가 있는 줄이 교차하는 칸부터 비교해 보세요."
      },
      {
        name: "4단계", count: 12,
        mission: "5×5 격자의 가로·세로 숫자 단서를 모두 만족하도록 구슬을 채우세요.",
        guideTitle: "4단계 · 다차원 논리 추리",
        guideRule: "5×5 대형 격자에서 5개의 가로줄과 5개의 세로줄 조건을 동시에 만족시켜야 합니다.",
        guideStrategy: "'5'인 줄은 전부 채우고 '0'인 줄은 전부 비운 뒤, 남은 칸 수와 필요한 구슬 수가 같아지는 줄을 연쇄적으로 찾아내세요!"
      }
    ]
  },
  {
    id: 2,
    title: "울타리 그리기",
    tip: "변을 터치하면 '빈 변 → 🟢 울타리 → ✕ 메모' 순으로 바뀌어요. '0' 주위에는 모두 ✕를 먼저 표시하세요!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "칸 안의 숫자만큼 변을 둘러 끊어지지 않는 닫힌 울타리를 완성하세요. (3×3~4×4)",
        guideTitle: "1단계 · 울타리 그리기 기본 규칙",
        guideRule: "칸 안의 숫자(0, 1, 2, 3)는 그 칸의 네 변 중 초록색 울타리 선이 지나가는 개수입니다. 모든 선은 끊어지거나 갈라지지 않고 닫힌 고리를 이루어야 합니다.",
        guideStrategy: "변을 두 번 터치하면 '✕ 메모'가 표시됩니다. 숫자 '0' 주변 네 변에는 모두 ✕를 먼저 표시해 길을 막아두세요!"
      },
      {
        name: "2단계", count: 12,
        mission: "0과 3, 모서리 단서를 조합해 하나의 닫힌 울타리를 완성하세요. (5×5~6×6)",
        guideTitle: "2단계 · 0과 3, 모서리(코너) 정석",
        guideRule: "숫자가 없는 빈칸 주변에는 울타리가 몇 개든 지나갈 수 있습니다.",
        guideStrategy: "• '0'과 '3'이 맞닿아 있으면 '3'의 나머지 세 변은 무조건 울타리입니다.\n• 격자 네 귀퉁이에 '3'이 있으면 바깥쪽 두 변은 무조건 울타리이고, '1'이 있으면 바깥쪽 두 변은 무조건 ✕입니다."
      },
      {
        name: "3단계", count: 12,
        mission: "이웃한 3-3과 조기 폐쇄 방지 규칙을 활용해 닫힌 울타리를 완성하세요. (6×6~7×7)",
        guideTitle: "3단계 · 연결과 차단 정석",
        guideRule: "모든 울타리 선은 하나의 커다란 단일 고리(또는 도넛 모양 고리)로 연결되어야 합니다.",
        guideStrategy: "• 두 개의 '3'이 변을 맞대고 나란히(3|3) 있으면 가운데 공유 변과 양 바깥 변 총 3줄이 확정됩니다.\n• 다른 숫자가 남아 있는데 자기들끼리 작은 고리로 먼저 닫히는 방향은 ✕로 차단하세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "지금까지 익힌 모든 추리 정석을 총동원해 닫힌 울타리를 완성하세요. (7×7~8×8)",
        guideTitle: "4단계 · 마스터 폐곡선 추리",
        guideRule: "7×7~8×8 대형 격자에서 흩어진 단서들을 연결해 닫힌 울타리를 완성합니다.",
        guideStrategy: "한 꼭짓점에 들어온 선이 갈 수 있는 방향이 단 한 곳뿐이라면 무조건 그쪽으로 이어집니다. [↩️ 되돌리기]를 적극 활용하세요!"
      }
    ]
  },
  {
    id: 3,
    title: "실 자르기",
    tip: "실의 위쪽을 자르면 그 아래에 매달린 구슬도 함께 떨어져 나갑니다!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "같은 구슬 배열을 서로 다른 두 가지 방법(방법 ①, 방법 ②)으로 각각 4번씩 잘라 1~5 구슬을 각 1개씩 남기세요.",
        guideTitle: "1단계 · 구슬 실 자르기 기본 & 쌍둥이 풀이",
        guideRule: "구슬 사이의 실 마디를 정해진 횟수만큼 잘라, 위쪽 가로 막대에 매달려 남은 구슬이 1부터 5까지 각각 1개씩만 되도록 만드세요.",
        guideStrategy: "쌍둥이 문제는 왼쪽(방법 ①)과 오른쪽(방법 ②) 보드에 서로 다른 위치로 가위질을 해서 두 가지 해답을 동시에 완성해야 합니다!"
      },
      {
        name: "2단계", count: 12,
        mission: "정해진 횟수만큼 실을 잘라 1~5 구슬이 각각 1개씩만 남도록 분리하세요.",
        guideTitle: "2단계 · 중복 숫자 분리 전략",
        guideRule: "실의 위쪽을 자르면 그 아래쪽에 연결된 모든 구슬이 함께 떨어져 나갑니다.",
        guideStrategy: "같은 숫자가 한 줄에 세로로 겹쳐 있다면 위쪽 숫자까지 살릴 수 없으므로, 그 줄에서 필요한 가장 위쪽 구슬 바로 아래를 자르세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "5번 잘라 6~9 구슬은 모두 없애고, 1~5 구슬만 각 1개씩 남기세요.",
        guideTitle: "3단계 · 불필요한 구슬(6~9) 제거 전략",
        guideRule: "1~5 외의 숫자(6, 7, 8, 9)가 단 하나라도 매달려 있으면 오답입니다.",
        guideStrategy: "6~9 구슬이 매달린 위치 위쪽은 반드시 잘라내야 하므로, 필수 절단 위치를 먼저 표시한 뒤 남은 가위질 횟수를 배분하세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "주어진 횟수만큼 실을 잘라 6~9는 모두 없애고 1~5 구슬만 각 1개씩 남기세요.",
        guideTitle: "4단계 · 다단·다열 복합 절단 추리",
        guideRule: "줄 수와 단 수가 늘어난 격자에서 정확히 정해진 횟수만큼만 가위질을 해야 합니다.",
        guideStrategy: "안 자르고 통째로 살릴 수 있는 줄(1~5 숫자만 있고 중복이 없는 줄)을 먼저 찾으면 나머지 줄을 자를 위치가 쉽게 보입니다!"
      }
    ]
  },
  {
    id: 4,
    title: "네모로직",
    tip: "숫자가 여러 개면 각 묶음 사이에 최소 1칸 이상의 빈칸이 들어가야 합니다. 우클릭으로 × 표시도 가능해요!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "가로·세로 연속 숫자 단서만큼 칸을 칠해 숨겨진 그림을 완성하세요. (5×5 격자)",
        guideTitle: "1단계 · 네모로직 기본 규칙",
        guideRule: "가로줄 왼쪽과 세로줄 위쪽의 숫자는 그 줄에서 연속으로 색칠해야 하는 칸의 묶음 길이입니다.",
        guideStrategy: "5×5 격자에서 숫자가 '5'인 줄은 5칸 전부 색칠하고, '0'인 줄은 전부 빈칸(× 표시)으로 비워두세요!"
      },
      {
        name: "2단계", count: 12,
        mission: "가로·세로 연속 숫자 단서만큼 칸을 칠해 숨겨진 그림을 완성하세요. (5×5~6×6)",
        guideTitle: "2단계 · 교집합(겹치는 칸) 원리",
        guideRule: "숫자가 두 개 이상 적혀 있으면 각 색칠 묶음 사이에 반드시 최소 1칸 이상의 빈칸이 있어야 합니다.",
        guideStrategy: "예를 들어 5칸 줄에 '4'가 있으면 왼쪽에서 4칸을 칠하든 오른쪽에서 4칸을 칠하든 가운데 3칸은 무조건 색칠됩니다!"
      },
      {
        name: "3단계", count: 12,
        mission: "경계면과 다중 숫자 단서를 추리해 숨겨진 픽셀 아트를 완성하세요. (6×6~7×7)",
        guideTitle: "3단계 · 경계면과 다중 묶음 추리",
        guideRule: "가로 단서와 세로 단서를 번갈아 확인하며 확정된 칸부터 채워 나갑니다.",
        guideStrategy: "벽(테두리)이나 이미 × 표시가 된 칸에 맞닿아 색칠된 칸이 있다면, 그 줄의 첫 번째 숫자만큼 바로 이어서 색칠할 수 있습니다!"
      },
      {
        name: "4단계", count: 12,
        mission: "빈칸 소거와 교차 추리를 활용해 정교한 픽셀 아트를 완성하세요. (7×7~8×8)",
        guideTitle: "4단계 · 마스터 픽셀 아트 추리",
        guideRule: "7×7~8×8 대형 격자에서 모든 가로·세로 연속 묶음 조건을 만족시켜야 합니다.",
        guideStrategy: "숫자 합과 중간 빈칸 수를 더했을 때 줄 전체 길이와 같아지는 줄(예: 7칸 줄의 '3 1 1' → 3+1+1+1+1=7)은 한 번에 전부 확정됩니다!"
      }
    ]
  },
  {
    id: 5,
    title: "네모 나누기",
    tip: "드래그하거나 두 모서리를 차례로 터치해 직사각형을 만드세요. 완성된 사각형을 다시 누르면 해제됩니다!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "각 직사각형 안에 숫자가 1개씩 들어가고, 칸 수(넓이)가 그 숫자와 같도록 격자를 나누세요. (4×4~5×5)",
        guideTitle: "1단계 · 네모 나누기 기본 규칙",
        guideRule: "격자 전체를 빈칸 없이 직사각형(정사각형 포함)들로 나누어야 하며, 각 직사각형 안에는 숫자가 정확히 1개씩만 들어가야 합니다.",
        guideStrategy: "숫자 '1'은 무조건 1×1 한 칸짜리 사각형입니다. 또한 3이나 5 같은 소수는 1×3, 1×5처럼 길쭉한 한 줄 막대 모양만 가능합니다!"
      },
      {
        name: "2단계", count: 12,
        mission: "4(1×4 vs 2×2)와 6(1×6 vs 2×3)의 모양을 구분해 격자를 빈틈없이 나누세요. (5×5~6×6)",
        guideTitle: "2단계 · 직사각형 모양 선택 전략",
        guideRule: "직사각형의 가로×세로 칸 수가 안의 숫자와 같아야 하며, 서로 다른 사각형이 겹칠 수 없습니다.",
        guideStrategy: "숫자 '4'는 1×4 막대 또는 2×2 정사각형이 될 수 있습니다. 주변 다른 숫자와 부딪히지 않고 고립된 빈칸을 남기지 않는 모양을 고르세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "구석 빈칸 역추적과 8(2×4)·9(3×3) 블록 분할을 활용해 격자를 나누세요. (6×6~7×7)",
        guideTitle: "3단계 · 구석 빈칸 역추적 전략",
        guideRule: "격자의 모든 칸이 반드시 하나의 직사각형에 포함되어야 합니다.",
        guideStrategy: "네 귀퉁이나 벽면의 빈칸을 덮을 수 있는 숫자가 단 하나뿐이라면, 그 숫자의 직사각형은 반드시 그 빈칸까지 뻗어 나가야 합니다!"
      },
      {
        name: "4단계", count: 12,
        mission: "10(2×5)·12(2×6, 3×4) 등 대형 블록의 약수 조건을 추리해 격자를 나누세요. (7×7~8×8)",
        guideTitle: "4단계 · 대형 블록 연역 추리",
        guideRule: "7×7~8×8 격자에서 큰 숫자(8, 9, 10, 12)의 가능한 가로×세로 조합을 비교합니다.",
        guideStrategy: "격자 크기가 8×8일 때 숫자 '12'는 1×12가 불가능하므로 2×6 또는 3×4만 가능합니다. 큰 숫자부터 자리를 먼저 잡아주세요!"
      }
    ]
  },
  {
    id: 6,
    title: "클립 연결하기",
    tip: "반투명 회색 클립을 클릭하거나 색깔 칩을 끌어다 놓아 색을 입히세요. 고정 위치부터 확정하면 쉬워요!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "제시된 탐정 추리 단서를 모두 만족하도록 4개의 색깔 클립을 일렬로 연결하세요.",
        guideTitle: "1단계 · 일렬 위치와 이웃 추리",
        guideRule: "아래 팔레트에서 색깔을 고른 뒤 회색 클립을 터치하거나 드래그해 모든 클립의 색을 채우세요.",
        guideStrategy: "'맨 왼쪽', '두 번째 칸'처럼 위치가 딱 정해진 고정 단서부터 먼저 채운 뒤, '바로 오른쪽/왼쪽' 이웃 단서를 연결하세요!"
      },
      {
        name: "2단계", count: 12,
        mission: "중복 색깔, 이웃 금지, 순서(~보다 왼쪽/오른쪽) 단서에 맞게 5개의 클립을 연결하세요.",
        guideTitle: "2단계 · 이웃 금지와 순서 추리",
        guideRule: "같은 색 클립이 여러 개 사용될 수 있으며, 모든 단서 카드가 초록색 체크(✅)가 되어야 합니다.",
        guideStrategy: "'같은 색끼리 이웃하지 않는다'는 조건이 있으면 띄엄띄엄 자리를 먼저 잡고, '~보다 왼쪽' 단서로 순서를 정하세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "간격 조건, 개수 카운팅, 좌우 대칭 단서를 분석해 6개의 클립을 연결하세요.",
        guideTitle: "3단계 · 간격과 좌우 대칭 추리",
        guideRule: "6칸 일렬 배치에서 거리와 대칭 조건을 동시에 만족시켜야 합니다.",
        guideStrategy: "'좌우 대칭' 조건이 있으면 1번↔6번, 2번↔5번, 3번↔4번 칸의 색깔이 항상 똑같다는 점을 이용하세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "윗줄과 아랫줄의 대칭·쌍·인접 금지 조건에 맞게 2줄 평행 클립을 연결하세요.",
        guideTitle: "4단계 · 2줄 평행(2차원) 복합 추리",
        guideRule: "2×3 또는 2×4 형태로 배열된 위·아래 두 줄의 클립 관계를 모두 만족시켜야 합니다.",
        guideStrategy: "'위아래 같은 색 쌍'인지 '서로 다른 색 쌍'인지 먼저 확인하고, 점대칭(대각선 반대편)과 좌우 대칭을 구분해 적용하세요!"
      }
    ]
  },
  {
    id: 7,
    title: "지뢰밭 통과하기",
    tip: "초록색 현재 위치에서 상하좌우 이웃 칸을 터치·드래그해 연결하세요. 이전 칸을 누르면 되돌아갑니다!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "출발(1)에서 시작해 지뢰(💣)를 피해 모든 빈 방을 한 번씩만 지나 도착 칸에서 멈추세요. (4×4)",
        guideTitle: "1단계 · 지뢰밭 통과하기 기본 규칙",
        guideRule: "출발(1) 칸에서 시작해 상하좌우 이웃한 빈 방으로 이동하며, 지뢰를 제외한 모든 빈 방을 빠짐없이 한 번씩 통과해야 합니다.",
        guideStrategy: "입구와 출구가 하나뿐인 막다른 빈 방은 중간에 들어갔다 나올 수 없으므로 반드시 경로의 맨 끝(도착점)이 되어야 합니다!"
      },
      {
        name: "2단계", count: 12,
        mission: "지뢰를 우회하여 모든 빈 방을 한 번씩 통과하는 하나의 경로를 완성하세요. (4×4~5×5)",
        guideTitle: "2단계 · 우회 경로와 외길 찾기",
        guideRule: "이미 지나온 방은 다시 밟을 수 없으며, 마지막 도착 번호 칸에서 모든 빈 방 방문이 끝나야 합니다.",
        guideStrategy: "지뢰 옆에 끼어 입구가 2개뿐인 방은 '들어오는 길'과 '나가는 길'이 자동으로 확정되므로 그 길부터 먼저 연결하세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "출발(1), 중간 순서 번호, 도착 칸을 정확한 차례에 밟으며 모든 빈 방을 통과하세요. (5×5)",
        guideTitle: "3단계 · 중간 순서 번호 맞추기",
        guideRule: "방 안에 숫자가 적힌 칸은 출발부터 세었을 때 정확히 그 번째 순서로 지나가야 합니다.",
        guideStrategy: "출발(1)과 중간 번호(예: 11) 사이의 칸 수를 미리 세어 보고, 몇 칸을 돌아서 들어가야 딱 11번째가 될지 계산해 보세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "넓은 격자에서 지뢰를 피하고 다중 순서 번호를 지켜 모든 방을 통과하세요. (5×5~6×6)",
        guideTitle: "4단계 · 다중 거점 경로 추리",
        guideRule: "5×5~6×6 격자에서 여러 개의 중간 순서 번호와 도착 번호를 모두 정확한 차례에 밟아야 합니다.",
        guideStrategy: "격자를 두 구역으로 나누어, 첫 번째 중간 번호까지는 구석 칸들을 모두 훑고 지나가야 다음 구역에서 칸이 남지 않습니다!"
      }
    ]
  },
  {
    id: 8,
    title: "별 연결하기",
    tip: "모서리 별은 최대 3방향, 테두리 변 별은 최대 5방향, 내부 별은 최대 8방향까지 연결할 수 있어요!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "이웃한 별끼리 선분이 교차하지 않게 연결해, 각 별 안의 숫자만큼 선이 모이도록 만드세요. (3×3)",
        guideTitle: "1단계 · 별 연결하기 기본 규칙",
        guideRule: "바로 이웃한 별(가로·세로·인접 대각선)끼리만 연결할 수 있으며, 대각선끼리 X자로 교차할 수 없습니다. (1번 문제는 선 개수 세기입니다.)",
        guideStrategy: "격자 모서리(귀퉁이) 별은 이웃 별이 3개뿐입니다. 따라서 모서리 별에 '3'이 적혀 있으면 이웃한 3방향 모두에 선을 그어야 합니다!"
      },
      {
        name: "2단계", count: 12,
        mission: "고차수 허브 별과 대각선 교차 금지 조건을 추리해 모든 별을 연결하세요. (3×3)",
        guideTitle: "2단계 · 대각선 교차 회피 추리",
        guideRule: "한 칸 안에서 두 대각선이 X자로 만날 수 없으므로, 한쪽 대각선이 확정되면 반대쪽 대각선은 연결할 수 없습니다.",
        guideStrategy: "가운데 별에 '7'이나 '8'처럼 큰 숫자가 있으면 주변 거의 모든 별과 연결되므로, 그 대각선들 때문에 막히는 바깥 대각선을 먼저 제외하세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "4×4 격자(16개 별)의 다중 허브 단서를 분석해 모든 별을 조건에 맞게 연결하세요.",
        guideTitle: "3단계 · 4×4 다중 허브 추리",
        guideRule: "16개의 별 각각에 적힌 숫자와 연결된 선분 개수가 모두 정확히 일치해야 합니다.",
        guideStrategy: "숫자 '1'이나 '2'처럼 연결 수가 작은 외곽 별부터 확정하면, 그 별과 연결되지 않는 나머지 방향을 지울 수 있어 내부 별의 선이 쉽게 드러납니다!"
      },
      {
        name: "4단계", count: 12,
        mission: "5×5 대형 격자(25개 별)의 모든 별 숫자 조건을 만족하도록 선을 연결하세요.",
        guideTitle: "4단계 · 5×5 별자리 네트워크 완성",
        guideRule: "25개 별 전체에서 교차 없이 모든 숫자 조건을 만족시켜야 합니다.",
        guideStrategy: "테두리 변에 있는 별에 '5'가 적혀 있으면 5방향 전부 연결, 모서리에 '3'이 있으면 3방향 전부 연결! 꽉 찬 별부터 찾아내세요!"
      }
    ]
  },
  {
    id: 9,
    title: "사다리 타기",
    tip: "도착 결과에서 출발점으로 거꾸로 올라가며 만나는 가로선을 따라가 보세요!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "사다리 경로를 추적해 빈칸(?)을 채우거나, 빠진 가로선·가림막·덧셈 경로를 완성하세요. (3~4줄)",
        guideTitle: "1단계 · 사다리 타기 기본 규칙",
        guideRule: "위에서 아래로 내려가다 가로선을 만나면 반드시 옆 세로줄로 건너갑니다. 같은 높이에서는 바로 옆 칸과 나란히 가로선을 놓을 수 없습니다.",
        guideStrategy: "도착 번호가 이미 정해져 있을 때는 아래에서 위로 거꾸로 올라가며 추적하면 어느 높이에 가로선이 필요한지 바로 알 수 있습니다!"
      },
      {
        name: "2단계", count: 12,
        mission: "다중 가로선 복원, 구름 가림막 속 가로선 추리, 가감산 경로를 완성하세요. (4~5줄)",
        guideTitle: "2단계 · 가림막과 가감산 경로 추리",
        guideRule: "가림막 구간 안의 점선을 눌러 숨겨진 가로선을 복원하고, 연산 문제에서는 상단 출발 숫자를 눌러 경로를 확인할 수 있습니다.",
        guideStrategy: "가림막 위쪽과 아래쪽에 고정된 가로선을 먼저 통과시킨 뒤, 가림막 입구와 출구의 번호 위치를 비교해 보세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "비공개 '?' 단서 추리, 최소 가로선 순열 만들기, 혼합 연산 경로를 완성하세요. (5~6줄)",
        guideTitle: "3단계 · 최소 가로선 & 혼합 연산",
        guideRule: "최소 가로선 문제에서는 정해진 가로선 개수만을 사용해 목표 도착 순서를 만들어야 합니다.",
        guideStrategy: "숫자를 한 칸 옆으로 옮길 때마다 가로선 1개가 필요합니다. 출발 번호와 도착 번호의 칸 거리 차이를 합산해 보세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "6줄 대형 가림막, 최소 순열 최적화, 다중 혼합 연산 사다리를 완성하세요.",
        guideTitle: "4단계 · 6줄 사다리 마스터 추리",
        guideRule: "6개 세로줄과 다중 연산·가림막 조건을 모두 만족시켜야 합니다.",
        guideStrategy: "곱셈(×2) 가로선은 지나가는 시점에 따라 결과값이 크게 달라집니다. 목표값이 큰 도착 칸부터 역추적해 보세요!"
      }
    ]
  },
  {
    id: 10,
    title: "규칙 찾기",
    tip: "그림을 고른 뒤 아래 입력창에 발견한 공통점이나 규칙을 간단히 적어야 정답 확인이 완료됩니다!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "위쪽 보기 그림(A → B)의 변하는 관계를 보고, ?에 알맞은 그림을 고른 뒤 이유를 적으세요.",
        guideTitle: "1단계 · 관계 유추하기 (A : B = C : ?)",
        guideRule: "첫 번째 그림이 두 번째 그림으로 변할 때의 규칙을 찾아 세 번째 그림에 똑같이 적용합니다.",
        guideStrategy: "도형의 회전(90도·180도), 상하·좌우 뒤집기, 안팎 크기 교환, 색칠 반전 중 어떤 변화가 일어났는지 비교해 보세요!"
      },
      {
        name: "2단계", count: 12,
        mission: "주어진 4개의 그림이 가진 공통점을 찾아 빈칸에 알맞은 그림을 고르고 이유를 적으세요.",
        guideTitle: "2단계 · 숨은 공통점 찾기",
        guideRule: "4개의 그림이 겉모양은 달라 보여도 모두 공통으로 가지고 있는 기하학적 성질이 1가지 있습니다.",
        guideStrategy: "바깥 테두리 모양, 색칠된 면적 비율(절반), 분할된 조각 수, 점대칭 여부 등을 하나씩 점검해 보세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "1 → 2 → 3 → 4 순서대로 변하는 규칙을 찾아 5번째 빈칸 그림을 고르고 이유를 적으세요.",
        guideTitle: "3단계 · 순차 변화 규칙 추론 ①",
        guideRule: "왼쪽에서 오른쪽으로 한 단계씩 진행할 때마다 일정한 규칙으로 그림이 바뀝니다.",
        guideStrategy: "점이나 선의 개수가 1개·2개씩 늘거나 줄어드는지, 아니면 시계 방향으로 한 칸씩 이동하는지 관찰해 보세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "두 가지 이상이 동시에 변하는 복합·누적 규칙을 찾아 5번째 그림을 고르고 이유를 적으세요.",
        guideTitle: "4단계 · 복합·누적 변화 규칙 추론 ②",
        guideRule: "바깥 도형과 안쪽 도형이 서로 다른 규칙으로 동시에 변하는 심화 패턴입니다.",
        guideStrategy: "한꺼번에 보려 하지 말고 ① 바깥 테두리 변화, ② 안쪽 도형 개수/위치 변화를 따로 나누어 추적하면 쉽게 풀립니다!"
      }
    ]
  },
  {
    id: 11,
    title: "카드 배열하기",
    tip: "2장 묶음은 문양 개수가 서로 같아야 하고, 3장 묶음은 모두 같거나 (2, 3, 4)처럼 1씩 연속되어야 합니다!",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "연속 2장은 같은 수, 연속 3장은 같은 수 또는 연속수가 되도록 5장의 카드를 완성하세요.",
        guideTitle: "1단계 · 카드 배열 기본 규칙 (2장 + 3장)",
        guideRule: "• 2장 묶음: 두 카드의 문양 개수가 서로 같아야 합니다. (예: 4, 4)\n• 3장 묶음: 세 카드가 모두 같거나(예: 5, 5, 5), 1씩 연속된 수(예: 2, 3, 4 또는 6, 5, 4)여야 합니다.",
        guideStrategy: "주어진 카드 중 똑같은 숫자가 2장 있는 카드를 먼저 찾아 2장 묶음에 배치하면 나머지 3장이 자연스럽게 결정됩니다!"
      },
      {
        name: "2단계", count: 12,
        mission: "6장의 카드를 3장 묶음 두 개로 배열하거나, 조건을 만족하는 부족한 1장을 모두 찾으세요.",
        guideTitle: "2단계 · 두 묶음 분할 & 복수 정답 찾기",
        guideRule: "3장 묶음 두 개 모두 각각 '모두 같은 수' 또는 '1씩 연속된 수' 조건을 만족해야 합니다.",
        guideStrategy: "마지막 1장을 모두 고르는 문제에서는 그 카드를 넣었을 때 6장을 3장씩 두 묶음으로 나눌 수 있는 후보를 하나씩 대입해 보세요!"
      },
      {
        name: "3단계", count: 12,
        mission: "8장의 카드를 (2장 + 3장 + 3장) 세 묶음 조건에 맞게 배열하거나 빈 카드를 채우세요.",
        guideTitle: "3단계 · 세 묶음 배열 추론 (2장 + 3장 + 3장)",
        guideRule: "8장의 카드를 앞의 2장 묶음(같은 수)과 뒤의 3장 묶음 두 개로 빈틈없이 나누어 배치합니다.",
        guideStrategy: "같은 숫자가 2장뿐인 카드를 2장 묶음 후보로 먼저 올려놓고, 남은 6장이 3장짜리 규칙 두 개로 깔끔히 나뉘는지 확인하세요!"
      },
      {
        name: "4단계", count: 12,
        mission: "7장의 단서 카드를 보고, (2장 + 3장 + 3장) 배열을 완성할 수 있는 마지막 1장을 모두 찾으세요.",
        guideTitle: "4단계 · 연역 추론 & 추가 조건 마스터",
        guideRule: "문제에 따라 '같은 숫자 카드 최대 4장 제한'이나 '모든 3장 묶음 연속수 조건'이 추가로 적용될 수 있습니다.",
        guideStrategy: "7장 중 이미 3장짜리 묶음 하나를 먼저 떼어놓고 생각하면, 남은 4장과 새 카드 1장으로 (2장 + 3장)을 만드는 문제로 단순해집니다!"
      }
    ]
  },
  {
    id: 12,
    title: "빈칸 채우기",
    tip: "주어진 단서 조각은 돌리거나 뒤집을 수 없습니다! 격자 폭이 3칸인 큰 조각부터 자리를 고정해 보세요.",
    stages: [
      {
        name: "1단계", count: 12,
        mission: "단서 조각(평행 이동만 가능)을 겹쳐 맞추어 3×3 격자에 9개의 모양을 알맞게 배치하세요.",
        guideTitle: "1단계 · 모양 조각 짜 맞추기",
        guideRule: "주어진 단서 조각들은 돌리거나 뒤집을 수 없으며(평행 이동만 가능), 여러 조각이 한 칸에서 겹치면 같은 모양이 일치해야 합니다.",
        guideStrategy: "가로 3칸, 세로 3칸, 또는 대각선 3칸짜리 조각은 3×3 격자 안에 들어갈 수 있는 위치가 단 한 곳뿐이므로 가장 먼저 고정하세요!"
      },
      {
        name: "2단계", count: 12,
        mission: "단서 조각과 기호 조건(홀수·짝수·소수·3의 배수)을 겹쳐 1~9 숫자를 중복 없이 채우세요.",
        guideTitle: "2단계 · 기초 숫자 조각 & 수의 성질",
        guideRule: "3×3 격자 안에 1부터 9까지의 자연수를 중복 없이 한 번씩만 사용하여 모든 조각 조건을 만족시켜야 합니다.",
        guideStrategy: "두 조각이 겹치는 칸에서 '소수(★)'와 '3의 배수(△)'가 만나면, 두 집합의 유일한 공통 원소인 '3'이 즉시 확정됩니다!"
      },
      {
        name: "3단계", count: 12,
        mission: "5가지 집합 기호(○, △, □, ★, ◎) 조각을 겹쳐 교집합의 원소로 1~9 격자를 완성하세요.",
        guideTitle: "3단계 · 집합 기호와 교집합 추론",
        guideRule: "상단 집합 표에 안내된 원소들 중 각 칸에 겹치는 모든 기호의 조건을 동시에 만족하는 숫자를 넣으세요.",
        guideStrategy: "예를 들어 ◎{1, 8}과 □{2, 4, 6, 8}이 겹치면 짝수인 '8'만 가능하고, ◎{1, 8}과 ○{1, 4, 9}가 겹치면 '1'이 확정됩니다!"
      },
      {
        name: "4단계", count: 12,
        mission: "빨간 빗금 부정 기호(여집합) 조각을 겹쳐 1~9 격자를 완성하고 5자리 비밀번호를 여세요.",
        guideTitle: "4단계 · 여집합(부정 기호) + 비밀번호 해독",
        guideRule: "빨간 빗금이 그어진 기호는 '그 집합에 속하지 않는 나머지 숫자'를 뜻합니다. 10~12번 문제는 격자 완성 후 ①~⑤ 순서대로 비밀번호가 열립니다.",
        guideStrategy: "◎{1, 8}과 빨간 빗금 □(홀수)가 한 칸에서 겹치면 '1'이 되고, 빨간 빗금 □(짝수)가 2×2 블록으로 나오면 짝수 {2,4,6,8} 4개를 모두 차지합니다!"
      }
    ]
  }
];

let activeStageIdx = 0;
let currentProblemIdx = 0;
const visitedStageSet = new Set();
const completedMap = {};
TOPICS_META.forEach(t => {
  completedMap[t.id] = t.stages.map(() => new Set());
});

// URL 파라미터(학생 잠금 모드 등) 확인
const urlParams = new URLSearchParams(window.location.search);
const isStudentMode = urlParams.get("mode") === "student";
const allowedLevelsParam = urlParams.get("levels");
const allowedLevels = isStudentMode && allowedLevelsParam
  ? allowedLevelsParam.split(",").map(Number).filter(n => !isNaN(n))
  : null;

if (allowedLevels && allowedLevels.length > 0) {
  activeStageIdx = allowedLevels[0];
}

function injectCommonLayout() {
  document.body.className = "workspace-body min-h-screen flex flex-col";
  const extraToolbarHtml = typeof getCustomToolbarButtons === "function" ? getCustomToolbarButtons() : "";

  document.body.innerHTML = `
    <!-- 상단 네비게이션 바: '생각을 키워요' 옆에 '논리 탐정단'만 남김 -->
    <header class="w-full bg-white/90 backdrop-blur-md border-b border-[#EAE3D5] sticky top-0 z-30 shrink-0">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-13 flex items-center justify-between">
        <div onclick="backToDashboard()" title="논리 탐정단 홈으로 이동" class="flex items-center gap-2.5 cursor-pointer">
          <div class="w-8 h-8 rounded-xl bg-[#10B981] flex items-center justify-center shadow-sm text-white">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="11" cy="11" r="7"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
              <path d="M11 8v6M8 11h6" stroke-width="2"></path>
            </svg>
          </div>
          <span class="text-lg sm:text-xl font-extrabold tracking-tight text-[#1E293B]">생각을 키워요</span>
          <span class="px-2.5 py-0.5 text-xs font-extrabold rounded-full bg-[#E6F7F2] text-[#0F766E] border border-[#BCEBE0]">
            논리 탐정단
          </span>
        </div>

        <div class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#5C5346]">
          <span class="text-[#F59E0B]">★</span>
          <span>완료</span>
          <span id="totalCompleted" class="text-[#0F766E] font-extrabold">0</span>
          <span class="text-[#9C9283]">/ <span id="totalQuestions">0</span></span>
        </div>
      </div>
    </header>

    <!-- 태블릿 가로모드 최적화 워크스페이스 뷰 -->
    <section id="workspaceView" class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 py-2.5 md:h-[calc(100dvh-3.25rem)] md:overflow-hidden">
      <div class="flex flex-col md:flex-row gap-3 items-stretch h-full">

        <!-- 좌측 사이드바 -->
        <aside class="w-full md:w-[238px] lg:w-[258px] shrink-0 bg-white rounded-3xl border border-[#EAE3D5] p-3.5 lg:p-4 flex flex-col justify-between shadow-xs md:overflow-y-auto">
          <div>
            ${isStudentMode ? "" : `
              <button onclick="backToDashboard()" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#E5DEC9] text-xs font-bold text-[#5C5346] transition cursor-pointer mb-2.5">
                <span>←</span>
                <span>메인으로</span>
              </button>
            `}

            <div class="flex items-center gap-2 mb-2.5 pb-2.5 border-b border-[#F3EFE6]">
              <span id="wsTopicBadge" class="px-2 py-0.5 rounded-lg bg-[#E6F7F2] text-[#0F766E] text-xs font-extrabold shrink-0"></span>
              <h2 id="wsTopicTitle" class="text-base font-black text-[#1E293B] tracking-tight truncate"></h2>
            </div>

            <div class="flex items-center justify-between mb-1.5">
              <span class="text-xs font-extrabold text-[#475569]">단계 선택</span>
              <span id="wsStageProgressText" class="text-xs font-extrabold text-[#0D9488]">0 / 12 완료</span>
            </div>

            <div id="wsStageButtons" class="grid grid-cols-4 gap-1.5 mb-2.5"></div>

            <!-- 중간 설명 박스 대신 '규칙 & 필승 전략' 확인 버튼 배치 -->
            <button onclick="openStageGuideModal(true)" class="w-full py-2 px-3 mb-3 rounded-xl bg-[#FEF9E7] hover:bg-[#FEF3C7] border border-[#FDE68A] text-xs font-extrabold text-[#B45309] flex items-center justify-center gap-1.5 transition cursor-pointer shadow-2xs active:scale-95">
              <span>📖</span>
              <span>규칙 &amp; 필승 전략</span>
            </button>

            <div>
              <div class="flex items-center justify-between mb-1.5">
                <span id="wsQuestionListLabel" class="text-xs font-extrabold text-[#475569]">1단계:</span>
                <span id="wsProblemSubTag" class="hidden text-[11px] font-bold text-[#0F766E] bg-[#E6F7F2] px-2 py-0.5 rounded-md"></span>
              </div>
              <div id="wsQuestionGrid" class="grid grid-cols-4 gap-1.5"></div>
            </div>
          </div>

          <!-- 하단 컴팩트 탐정 추리 포인트 (리마인더) -->
          <div class="mt-3 pt-2.5 border-t border-[#F3EFE6]">
            <div class="rounded-xl bg-[#F4F9F7] border border-[#D5EBE4] px-2.5 py-2">
              <div class="text-[11px] font-extrabold text-[#0F766E] mb-0.5">💡 탐정 추리 포인트</div>
              <p id="wsTopicTip" class="text-[11px] text-[#52606D] leading-snug"></p>
            </div>
          </div>
        </aside>

        <!-- 우측 메인 작업 영역 -->
        <div class="flex-1 bg-white rounded-3xl border border-[#EAE3D5] p-3 lg:p-4 flex flex-col gap-2.5 shadow-xs min-h-0">
          <!-- 상단 툴바 -->
          <div class="rounded-2xl bg-[#F4F9F7] border border-[#DCECE6] px-3 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div class="flex items-center gap-2">
              <span class="px-2 py-0.5 rounded-lg bg-white border border-[#DCECE6] text-xs font-extrabold text-[#0F766E]">
                입력 방식
              </span>
              <div id="wsToolGuide" class="flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg bg-white border border-[#EAE3D5] text-xs font-bold text-[#334155]"></div>
            </div>

            <div id="wsActionButtons" class="flex flex-wrap items-center gap-1.5">
              ${extraToolbarHtml}
              <button onclick="showHintStep()" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A]/80 border border-[#FDE68A] text-xs font-extrabold text-[#B45309] transition cursor-pointer active:scale-95">
                <span>💡</span>
                <span>힌트</span>
              </button>
              <button onclick="resetCurrentProblem()" class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#E6F7F2] hover:bg-[#D1F2E8] border border-[#BCEBE0] text-xs font-extrabold text-[#0F766E] transition cursor-pointer active:scale-95">
                <span>🔄</span>
                <span>다시하기</span>
              </button>
              <button onclick="checkCurrentAnswer()" class="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs font-extrabold transition cursor-pointer shadow-xs active:scale-95">
                <span>✨</span>
                <span>정답 확인</span>
              </button>
            </div>
          </div>

          <!-- 문제 보드 컨테이너 -->
          <div class="flex-1 rounded-2xl border-2 border-dashed border-[#E2DDD2] bg-[#FDFBF7]/60 p-3 lg:p-4 flex flex-col justify-between relative min-h-0 overflow-y-auto">
            <div class="flex flex-col gap-2 shrink-0">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-2">
                  <!-- 주제는 삭제하고 단순하게 '1-1' 형식으로만 표시 -->
                  <h3 id="wsProblemHeading" class="text-lg lg:text-xl font-black text-[#0F766E] tracking-tight"></h3>
                  <span id="wsPuzzleFocusBadge" class="hidden px-2.5 py-0.5 rounded-lg bg-[#E6F7F2] text-[#0F766E] border border-[#BCEBE0] text-xs font-extrabold"></span>
                </div>
                <div class="flex items-center gap-2">
                  <span id="wsExtraStatusBadge" class="hidden px-3 py-1 rounded-full bg-[#E6F7F2] border border-[#99D5C9] text-xs font-extrabold text-[#0F766E]"></span>
                  <span id="wsStatusPill" class="px-3 py-1 rounded-full bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#6E6557]"></span>
                </div>
              </div>

              <!-- 문제 제시문장(배열조건, 미션 등) 눈에 띄게 강조 게시 -->
              <div class="rounded-xl bg-[#FFFBEB] border-2 border-[#FCD34D] px-3.5 py-2 flex items-center gap-2 shadow-2xs">
                <span class="px-2 py-0.5 rounded-md bg-[#F59E0B] text-white text-[11px] font-black shrink-0">미션</span>
                <p id="wsMissionText" class="text-xs sm:text-sm font-extrabold text-[#78350F] leading-snug"></p>
              </div>
            </div>

            <!-- 각 주제별 퍼즐 보드가 그려지는 영역 -->
            <div id="wsBoardArea" class="flex-1 flex flex-col items-center justify-center my-auto py-1.5"></div>

            <!-- 하단 피드백 및 이전/다음 문제 이동 -->
            <div class="pt-1.5 flex flex-wrap items-center justify-between gap-2 shrink-0">
              <div id="wsFeedbackBox" class="text-xs font-extrabold px-3.5 py-1.5 rounded-xl whitespace-pre-line hidden"></div>
              <div class="flex items-center gap-2 ml-auto">
                <button id="wsPrevBtn" onclick="prevProblem()" class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#5C5346] disabled:opacity-40 transition cursor-pointer active:scale-95">
                  ← 이전 문제
                </button>
                <button id="wsNextBtn" onclick="nextProblem()" class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#5C5346] disabled:opacity-40 transition cursor-pointer active:scale-95">
                  다음 문제 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- 단계별 규칙 & 필승 전략 자동/수동 모달 -->
    <div id="stageGuideModal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] hidden items-center justify-center z-50 p-4">
      <div class="bg-white border-2 border-[#BCEBE0] rounded-3xl max-w-lg w-full p-6 shadow-2xl">
        <div class="flex items-center justify-between pb-3 mb-4 border-b border-[#EAE3D5]">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] text-xs font-extrabold">📖 규칙 &amp; 필승 전략</span>
            <h3 id="stageGuideModalTitle" class="text-base sm:text-lg font-black text-[#1E293B]"></h3>
          </div>
          <button onclick="closeStageGuideModal()" class="w-8 h-8 rounded-full bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] font-bold flex items-center justify-center cursor-pointer">✕</button>
        </div>
        <div class="space-y-3 text-xs sm:text-sm text-[#334155] leading-relaxed">
          <div class="p-3.5 rounded-2xl bg-[#F4F9F7] border border-[#DCECE6]">
            <div class="font-extrabold text-[#0F766E] mb-1">📌 기본 규칙</div>
            <p id="stageGuideModalRule" class="whitespace-pre-line"></p>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A]">
            <div class="font-extrabold text-[#B45309] mb-1">💡 탐정 필승 전략</div>
            <p id="stageGuideModalStrategy" class="whitespace-pre-line"></p>
          </div>
        </div>
        <div class="mt-5 pt-3 border-t border-[#EAE3D5] flex justify-end">
          <button onclick="closeStageGuideModal()" class="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-extrabold transition cursor-pointer shadow-xs active:scale-95">
            알겠어요! 도전하기 ✨
          </button>
        </div>
      </div>
    </div>

    <!-- 정답 완료 모달 (마지막 단계 마지막 문제 시 '메인으로' 버튼 노출) -->
    <div id="successModal" class="fixed inset-0 bg-slate-900/35 backdrop-blur-[2px] hidden items-center justify-center z-50 p-4">
      <div class="bg-white border-2 border-[#BCEBE0] rounded-3xl max-w-sm w-full p-6 text-center shadow-2xl transform transition-all">
        <div class="w-14 h-14 rounded-full bg-[#FEF9E7] border border-[#FDE68A] mx-auto mb-3 flex items-center justify-center text-3xl shadow-2xs">
          🎉
        </div>
        <h3 class="text-xl font-black text-[#1E293B] tracking-tight mb-1">참 잘했어요!</h3>
        <div id="successModalDesc" class="text-xs sm:text-sm font-medium text-[#64748B] mb-3">
          문제를 해결했어요!
        </div>
        <div id="successArtPreview" class="hidden flex-col items-center justify-center bg-[#FDFBF7] border border-[#EAE3D5] rounded-2xl py-2.5 px-4 mb-4"></div>
        <div id="successModalButtons" class="grid grid-cols-2 gap-2.5">
          <button onclick="closeSuccessModal()" class="py-3 px-4 rounded-2xl bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] text-xs sm:text-sm font-extrabold transition cursor-pointer active:scale-95">
            다시 보기
          </button>
          <button id="successNextBtn" onclick="goNextFromModal()" class="py-3 px-4 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-extrabold shadow-sm transition cursor-pointer active:scale-95">
            다음 문제 →
          </button>
        </div>
      </div>
    </div>
  `;
}

function openStageGuideModal(forceOpen = false) {
  const key = `${ACTIVE_TOPIC_ID}_${activeStageIdx}`;
  if (!forceOpen && visitedStageSet.has(key)) return;
  visitedStageSet.add(key);

  const topic = TOPICS_META.find(t => t.id === ACTIVE_TOPIC_ID);
  const stage = topic.stages[activeStageIdx];
  document.getElementById("stageGuideModalTitle").textContent = stage.guideTitle || `${stage.name} 규칙 & 필승 전략`;
  document.getElementById("stageGuideModalRule").textContent = stage.guideRule || stage.mission;
  document.getElementById("stageGuideModalStrategy").textContent = stage.guideStrategy || topic.tip;

  const modal = document.getElementById("stageGuideModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeStageGuideModal() {
  const modal = document.getElementById("stageGuideModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    TOPICS_META.forEach(t => {
      if (Array.isArray(parsed[t.id])) {
        completedMap[t.id] = t.stages.map((_, idx) => new Set(parsed[t.id][idx] || []));
      }
    });
    // 기존 개별 키에 저장된 기록이 있으면 자동 통합
    const legacyKeys = {
      5: "logic_detective_topic5_v2",
      6: "logic_detective_topic6_v2",
      7: "logic_detective_topic7_48_v1",
      8: "logic_detective_topic8_v8"
    };
    let migrated = false;
    Object.entries(legacyKeys).forEach(([tid, lKey]) => {
      const lRaw = localStorage.getItem(lKey);
      if (lRaw) {
        const lParsed = JSON.parse(lRaw);
        if (Array.isArray(lParsed)) {
          lParsed.forEach((arr, sIdx) => {
            if (Array.isArray(arr) && completedMap[tid][sIdx]) {
              arr.forEach(num => completedMap[tid][sIdx].add(num));
              migrated = true;
            }
          });
        }
      }
    });
    if (migrated) saveProgress();
  } catch (e) {}
}

function saveProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const obj = raw ? JSON.parse(raw) : {};
    TOPICS_META.forEach(t => {
      obj[t.id] = completedMap[t.id].map(set => Array.from(set));
    });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(obj));
  } catch (e) {}
}

function updateHeaderCounts() {
  const totalQ = TOPICS_META.reduce((acc, t) => acc + t.stages.reduce((s, st) => s + st.count, 0), 0);
  let totalDone = 0;
  Object.values(completedMap).forEach(arr => arr.forEach(set => { totalDone += set.size; }));
  document.getElementById("totalQuestions").textContent = totalQ;
  document.getElementById("totalCompleted").textContent = totalDone;
}

function markCurrentSolved() {
  completedMap[ACTIVE_TOPIC_ID][activeStageIdx].add(currentProblemIdx + 1);
  if (typeof getTwinPartnerIdx === "function") {
    const partnerIdx = getTwinPartnerIdx(activeStageIdx, currentProblemIdx);
    if (partnerIdx !== null && partnerIdx !== undefined) {
      completedMap[ACTIVE_TOPIC_ID][activeStageIdx].add(partnerIdx + 1);
    }
  }
  saveProgress();
  updateHeaderCounts();
}

function backToDashboard() {
  if (isStudentMode) return;
  window.location.href = "home.html";
}

function selectStage(stageIdx) {
  if (allowedLevels && !allowedLevels.includes(stageIdx)) return;
  activeStageIdx = stageIdx;
  currentProblemIdx = 0;
  if (typeof onProblemChange === "function") onProblemChange();
  renderWorkspace(true);
  openStageGuideModal(false);
}

function selectProblem(problemIdx) {
  let targetIdx = problemIdx;
  if (typeof normalizeProblemIdx === "function") {
    targetIdx = normalizeProblemIdx(activeStageIdx, problemIdx);
  }
  currentProblemIdx = targetIdx;
  if (typeof onProblemChange === "function") onProblemChange();
  renderWorkspace(true);
}

function prevProblem() {
  if (currentProblemIdx <= 0) return;
  let prevIdx = currentProblemIdx - 1;
  if (typeof normalizeProblemIdx === "function") {
    prevIdx = normalizeProblemIdx(activeStageIdx, prevIdx);
  }
  currentProblemIdx = prevIdx;
  if (typeof onProblemChange === "function") onProblemChange();
  renderWorkspace(true);
}

function nextProblem() {
  const topic = TOPICS_META.find(t => t.id === ACTIVE_TOPIC_ID);
  const maxCount = topic.stages[activeStageIdx].count;
  let nextIdx = currentProblemIdx + 1;
  if (typeof getTwinPartnerIdx === "function") {
    const partnerIdx = getTwinPartnerIdx(activeStageIdx, currentProblemIdx);
    if (partnerIdx !== null && partnerIdx === nextIdx) nextIdx++;
  }
  if (nextIdx < maxCount) {
    currentProblemIdx = nextIdx;
    if (typeof onProblemChange === "function") onProblemChange();
    renderWorkspace(true);
  }
}

function renderWorkspace(resetBoard = true) {
  const topic = TOPICS_META.find(t => t.id === ACTIVE_TOPIC_ID);
  const stage = topic.stages[activeStageIdx];
  const completedSet = completedMap[topic.id][activeStageIdx];

  document.getElementById("wsTopicBadge").textContent = `주제 ${topic.id}`;
  document.getElementById("wsTopicTitle").textContent = topic.title;
  document.getElementById("wsStageProgressText").textContent = `${completedSet.size} / ${stage.count} 완료`;
  document.getElementById("wsQuestionListLabel").textContent = `${stage.name}:`;

  const customTip = typeof getCustomTopicTip === "function" ? getCustomTopicTip(activeStageIdx, currentProblemIdx) : null;
  document.getElementById("wsTopicTip").textContent = customTip || topic.tip;

  // 주제는 삭제하고 단순하게 '1-1' 형식으로만 표시
  const partnerIdx = typeof getTwinPartnerIdx === "function" ? getTwinPartnerIdx(activeStageIdx, currentProblemIdx) : null;
  if (partnerIdx !== null && partnerIdx !== undefined) {
    const firstNum = Math.min(currentProblemIdx, partnerIdx) + 1;
    const secondNum = Math.max(currentProblemIdx, partnerIdx) + 1;
    document.getElementById("wsProblemHeading").textContent = `${activeStageIdx + 1}-${firstNum} · ${activeStageIdx + 1}-${secondNum}`;
  } else {
    document.getElementById("wsProblemHeading").textContent = `${activeStageIdx + 1}-${currentProblemIdx + 1}`;
  }

  // 문제 제시문장(미션) 눈에 띄게 게시
  const customMission = typeof getCustomProblemMission === "function" ? getCustomProblemMission(activeStageIdx, currentProblemIdx) : null;
  document.getElementById("wsMissionText").innerHTML = customMission || stage.mission;

  document.getElementById("wsStageButtons").innerHTML = topic.stages.map((st, idx) => {
    const isLocked = allowedLevels && !allowedLevels.includes(idx);
    const isSelected = idx === activeStageIdx;
    return `
      <button onclick="selectStage(${idx})" ${isLocked ? "disabled" : ""} class="py-1.5 px-1 rounded-xl text-xs font-extrabold transition ${
        isLocked
          ? "bg-slate-100 text-slate-300 border border-slate-200 cursor-not-allowed"
          : isSelected
          ? "bg-[#0D9488] text-white shadow-xs cursor-pointer"
          : "bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] border border-[#E5DEC9] cursor-pointer"
      }">
        ${isLocked ? "🔒" : st.name}
      </button>
    `;
  }).join("");

  let qHtml = "";
  for (let i = 0; i < stage.count; i++) {
    const num = i + 1;
    const isCurrent = i === currentProblemIdx || (partnerIdx !== null && i === partnerIdx);
    const isDone = completedSet.has(num);
    const itemPartner = typeof getTwinPartnerIdx === "function" ? getTwinPartnerIdx(activeStageIdx, i) : null;

    let btnClass = "bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] border border-[#E5DEC9]";
    if (isCurrent) {
      btnClass = "bg-[#0D9488] text-white ring-2 ring-[#99D5C9] shadow-xs";
    } else if (isDone) {
      btnClass = "bg-[#E6F7F2] text-[#0F766E] border border-[#99D5C9]";
    }

    qHtml += `
      <button onclick="selectProblem(${i})" class="h-8.5 lg:h-9 rounded-full text-xs font-extrabold transition cursor-pointer flex items-center justify-center relative ${btnClass}">
        <span>${num}</span>
        ${itemPartner !== null && itemPartner !== undefined ? `<span class="absolute -top-1 -right-0.5 text-[9px] bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] rounded-full px-1 leading-tight">쌍</span>` : ""}
      </button>
    `;
  }
  document.getElementById("wsQuestionGrid").innerHTML = qHtml;

  document.getElementById("wsPrevBtn").disabled = currentProblemIdx === 0;
  let nextIdx = currentProblemIdx + 1;
  if (partnerIdx !== null && partnerIdx === nextIdx) nextIdx++;
  document.getElementById("wsNextBtn").disabled = nextIdx >= stage.count;
  document.getElementById("wsFeedbackBox").classList.add("hidden");

  if (typeof renderTopicPuzzle === "function") {
    renderTopicPuzzle(resetBoard);
  }
}

function openSuccessModal(customDescOrHtml, previewHtml, isHtmlDesc = false) {
  const topic = TOPICS_META.find(t => t.id === ACTIVE_TOPIC_ID);
  const stage = topic.stages[activeStageIdx];
  const partnerIdx = typeof getTwinPartnerIdx === "function" ? getTwinPartnerIdx(activeStageIdx, currentProblemIdx) : null;

  let nextIdx = currentProblemIdx + 1;
  if (partnerIdx !== null && partnerIdx === nextIdx) nextIdx++;

  const isLastStage = allowedLevels
    ? activeStageIdx === allowedLevels[allowedLevels.length - 1]
    : activeStageIdx >= topic.stages.length - 1;
  const isFinalProblem = nextIdx >= stage.count && isLastStage;

  const descEl = document.getElementById("successModalDesc");
  if (isHtmlDesc && customDescOrHtml) {
    descEl.innerHTML = customDescOrHtml;
  } else {
    descEl.textContent = customDescOrHtml || `${activeStageIdx + 1}-${currentProblemIdx + 1} 문제를 해결했어요!`;
  }

  const previewEl = document.getElementById("successArtPreview");
  if (previewHtml) {
    previewEl.innerHTML = previewHtml;
    previewEl.classList.remove("hidden");
    previewEl.classList.add("flex");
  } else {
    previewEl.classList.add("hidden");
    previewEl.classList.remove("flex");
  }

  // 마지막 단계 마지막 문제를 풀면 '메인으로' 또는 학생 모드 시 '다음 수업 선택' 버튼 배치
  const nextBtn = document.getElementById("successNextBtn");
  if (isFinalProblem) {
    nextBtn.innerHTML = isStudentMode ? `<span>📚</span> <span>다음 수업 선택</span>` : `<span>🏠</span> <span>메인으로</span>`;
    nextBtn.className = "py-3 px-4 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-white text-xs sm:text-sm font-extrabold shadow-sm transition cursor-pointer active:scale-95 flex items-center justify-center gap-1.5";
    nextBtn.onclick = () => {
      if (isStudentMode) {
        const d = urlParams.get("date") || "";
        window.location.href = d ? `../index.html?today=${encodeURIComponent(d)}` : "../index.html";
      } else {
        window.location.href = "home.html";
      }
    };
  } else {
    nextBtn.textContent = "다음 문제 →";
    nextBtn.className = "py-3 px-4 rounded-2xl bg-[#0D9488] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-extrabold shadow-sm transition cursor-pointer active:scale-95";
    nextBtn.onclick = goNextFromModal;
  }

  const modal = document.getElementById("successModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeSuccessModal() {
  const modal = document.getElementById("successModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function goNextFromModal() {
  closeSuccessModal();
  const topic = TOPICS_META.find(t => t.id === ACTIVE_TOPIC_ID);
  const stage = topic.stages[activeStageIdx];
  const partnerIdx = typeof getTwinPartnerIdx === "function" ? getTwinPartnerIdx(activeStageIdx, currentProblemIdx) : null;

  let nextIdx = currentProblemIdx + 1;
  if (partnerIdx !== null && partnerIdx === nextIdx) nextIdx++;

  if (nextIdx < stage.count) {
    currentProblemIdx = nextIdx;
    if (typeof onProblemChange === "function") onProblemChange();
    renderWorkspace(true);
  } else if (allowedLevels) {
    const curPos = allowedLevels.indexOf(activeStageIdx);
    if (curPos >= 0 && curPos < allowedLevels.length - 1) {
      activeStageIdx = allowedLevels[curPos + 1];
      currentProblemIdx = 0;
      if (typeof onProblemChange === "function") onProblemChange();
      renderWorkspace(true);
      openStageGuideModal(false);
    } else {
      window.location.href = "home.html";
    }
  } else if (activeStageIdx < topic.stages.length - 1) {
    activeStageIdx++;
    currentProblemIdx = 0;
    if (typeof onProblemChange === "function") onProblemChange();
    renderWorkspace(true);
    openStageGuideModal(false);
  } else {
    window.location.href = "home.html";
  }
}

function showWsFeedback(msg, styleClasses) {
  const box = document.getElementById("wsFeedbackBox");
  box.textContent = msg;
  box.className = `text-xs font-extrabold px-3.5 py-1.5 rounded-xl whitespace-pre-line ${styleClasses}`;
  box.classList.remove("hidden");
}

window.addEventListener("DOMContentLoaded", () => {
  injectCommonLayout();
  loadProgress();
  updateHeaderCounts();
  renderWorkspace(true);
  openStageGuideModal(false);
});


// 통합 교무실 실시간 모니터링 및 구글 시트 날짜별 탭 연동 모듈 (논리 탐정단)
(function() {
  const LOGIC_LOGS_KEY = "logic_detective_logs_v1";
  const LOGIC_GAS_KEY = "logic_detective_gas_url_v1";
  const ACTIVE_STUDENT_KEY = "thinking_series_student_num_v1";
  let currentRecord = null;
  let startedAt = Date.now();

  function getSid() {
    return urlParams.get("sid") || localStorage.getItem(ACTIVE_STUDENT_KEY) || "자유학습";
  }
  function getDateStr() {
    return urlParams.get("date") || urlParams.get("class") || new Date().toISOString().slice(0, 10);
  }
  function getGasUrl() {
    return urlParams.get("gas") || localStorage.getItem(LOGIC_GAS_KEY) || "";
  }
  function nowTime() {
    const d = new Date();
    return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
  }

  function syncRecord(statusOverride = null, inc = {}) {
    const topic = TOPICS_META.find(t => t.id === ACTIVE_TOPIC_ID);
    if (!topic) return;
    const sid = getSid();
    const dateStr = getDateStr();
    const topicSlug = urlParams.get("topic") || `logic_${topic.id}`;
    const key = `${sid}|${dateStr}|${topicSlug}|${activeStageIdx}|${currentProblemIdx}`;

    let logs = [];
    try { logs = JSON.parse(localStorage.getItem(LOGIC_LOGS_KEY) || "[]"); } catch (e) {}
    const idx = logs.findIndex(item => item.key === key);
    const prev = idx !== -1 ? logs[idx] : { attempts: 0, resets: 0, hints: 0, elapsedSec: 0, status: "solving" };

    const now = Date.now();
    const delta = Math.floor((now - startedAt) / 1000);
    if (delta > 0) startedAt = now;

    const attempts = (prev.attempts || 0) + (inc.attempt || 0);
    const resets = (prev.resets || 0) + (inc.reset || 0);
    const hints = (prev.hints || 0) + (inc.hint || 0);
    const elapsedSec = (prev.elapsedSec || 0) + Math.max(0, delta);

    let status = statusOverride || prev.status || "solving";
    if (status !== "done") {
      status = (attempts >= 5 || hints >= 2) ? "help" : "solving";
    }

    const rec = {
      key,
      date: dateStr,
      series: "logic",
      studentId: sid,
      studentName: `${sid}번`,
      className: dateStr,
      topicId: topicSlug,
      topicTitle: topic.title,
      levelIdx: activeStageIdx,
      levelTitle: `${activeStageIdx + 1}단계`,
      problemIdx: currentProblemIdx,
      problemNum: currentProblemIdx + 1,
      status,
      attempts,
      resets,
      hints,
      elapsedSec,
      updatedAt: nowTime()
    };

    if (idx !== -1) logs[idx] = rec;
    else logs.push(rec);
    try { localStorage.setItem(LOGIC_LOGS_KEY, JSON.stringify(logs)); } catch (e) {}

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

  const origRenderWorkspace = window.renderWorkspace;
  window.renderWorkspace = function(resetBoard = true) {
    origRenderWorkspace(resetBoard);
    if (resetBoard) {
      startedAt = Date.now();
      syncRecord(null, {});
    }
  };

  const origMarkSolved = window.markCurrentSolved;
  window.markCurrentSolved = function() {
    origMarkSolved();
    syncRecord("done", { attempt: 1 });
  };

  window.addEventListener("DOMContentLoaded", () => {
    if (typeof window.showHintStep === "function") {
      const origHint = window.showHintStep;
      window.showHintStep = function() {
        syncRecord(null, { hint: 1 });
        return origHint.apply(this, arguments);
      };
    }
    if (typeof window.resetCurrentProblem === "function") {
      const origReset = window.resetCurrentProblem;
      window.resetCurrentProblem = function() {
        syncRecord(null, { reset: 1 });
        return origReset.apply(this, arguments);
      };
    }
    if (typeof window.checkCurrentAnswer === "function") {
      const origCheck = window.checkCurrentAnswer;
      window.checkCurrentAnswer = function() {
        syncRecord(null, { attempt: 1 });
        return origCheck.apply(this, arguments);
      };
    }
  });
})();
