// common.js - 도형 탐험대 12개 주제 공통 레이아웃, 진행률, 교사 관리 및 모니터링 모듈
const STORAGE_KEY = "shape_explorer_progress_v1";
const LOGS_STORAGE_KEY = "shape_explorer_logs_v1";
const GAS_URL_STORAGE_KEY = "shape_explorer_gas_url_v1";

// 12개 주제 공통 메타데이터 및 단계별 규칙 & 필승 전략 (총 547문항)
const TOPICS_META = [
  {
    id: 1, key: "brick", title: "창의력 블릭",
    tip: "벽돌은 짝수 줄과 홀수 줄이 반 칸씩 어긋나 있어요. 가로가 긴 조각부터 기준을 잡아보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "주어진 3조각을 모두 사용하여 빈칸 없이 모양을 완성하세요.", guideTitle: "1단계 · 창의력 블릭 기본 규칙", guideRule: "위쪽 바구니에 주어진 3개의 벽돌 조각을 모두 사용하여 아래 목표 모양을 빈틈없이 채워야 합니다.", guideStrategy: "벽돌 격자는 줄마다 반 칸씩 어긋나 있습니다. 3칸 일자(초록색)가 들어갈 수 있는 긴 줄부터 먼저 자리를 잡아보세요!" },
      { name: "2단계", count: 12, mission: "주어진 4조각을 모두 사용하여 빈칸 없이 모양을 완성하세요.", guideTitle: "2단계 · 4조각 입체 조합 추리", guideRule: "제시된 4개의 벽돌 조각을 모두 사용해 12칸짜리 목표 모양을 완성합니다.", guideStrategy: "삐쭉하게 튀어나온 한 칸짜리 돌출부는 대각선 모양 조각(빨강·노랑·보라)의 끝부분만 들어갈 수 있습니다!" },
      { name: "3단계", count: 12, mission: "주어진 5조각을 모두 사용하여 빈칸 없이 모양을 완성하세요.", guideTitle: "3단계 · 5조각 전체 마스터", guideRule: "5가지 색깔 벽돌 조각을 모두 사용하여 15칸 모양을 빈틈없이 채워야 합니다.", guideStrategy: "파랑색과 보라색 조각의 평평한 밑변을 바깥 테두리에 먼저 맞추면 쉽습니다!" },
      { name: "4단계", count: 9, mission: "제시된 5조각 중 알맞은 3조각만 골라 모양을 완성하세요.", guideTitle: "4단계 · 5개 중 3개 선택 추리", guideRule: "5개의 조각 중 딱 3개만 선택해 9칸 모양을 완성해야 합니다.", guideStrategy: "목표 모양의 전체 높이와 가로 폭을 먼저 살펴보고, 들어갈 수 없는 형태의 조각을 먼저 제외해 보세요!" },
      { name: "5단계", count: 9, mission: "제시된 5조각 중 알맞은 4조각만 골라 모양을 완성하세요.", guideTitle: "5단계 · 5개 중 4개 선택 추리", guideRule: "5개의 조각 중 4개를 골라 12칸 모양을 완성합니다.", guideStrategy: "전체 15칸에서 빠지는 1조각(3칸)이 어떤 모양일지 역으로 상상해 보세요!" }
    ]
  },
  {
    id: 2, key: "sutile", title: "수타일",
    tip: "숫자 블록을 선택한 뒤 [90° 돌리기]와 [뒤집기]로 방향을 바꿔 가로줄과 세로줄의 목표 합을 동시에 맞춰보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "1~2칸 숫자 조각을 회전해 배치하고 가로·세로 목표 합을 동시에 맞추세요.", guideTitle: "1단계 · 방향 전환과 기초 합", guideRule: "주어진 1~2칸 숫자 조각을 빈칸에 모두 배치해 오른쪽과 아래쪽에 표시된 가로·세로 목표 합을 완성합니다.", guideStrategy: "이미 고정된 숫자가 있는 줄부터 남은 합이 얼마인지 계산하면 들어갈 조각이 바로 보입니다!" },
      { name: "2단계", count: 12, mission: "꺾인 트로미노(3칸) 조각을 돌리고 뒤집어 가로·세로 목표 합을 완성하세요.", guideTitle: "2단계 · 꺾임과 평면 이동", guideRule: "ㄱ자 모양 트로미노 조각을 [90° 돌리기]와 [좌우·상하 뒤집기]로 맞춰 빈칸을 채웁니다. 노란 별표(★×2) 칸은 숫자가 2배로 계산됩니다!", guideStrategy: "꺾인 꼭짓점 숫자는 가로줄과 세로줄에 동시에 더해지므로 교차점부터 자리를 잡아보세요!" },
      { name: "3단계", count: 12, mission: "테트로미노(4칸) 복합 블록을 배치하고 함정 조각을 걸러내 목표 합을 완성하세요.", guideTitle: "3단계 · 복합 블록과 조건 추론", guideRule: "4칸짜리 테트로미노 조각들을 배치하되, 여분으로 주어진 함정 조각은 제외하고 목표 개수로 판을 완성합니다.", guideStrategy: "숫자가 지나치게 크거나 모서리에 1칸 빈틈을 만드는 함정 조각부터 먼저 찾아 제외하세요!" },
      { name: "4단계", count: 12, mission: "격자를 꽉 채우지 않고 빈칸(0)을 남겨 가로·세로 목표 합을 만족하도록 조각을 배치하세요.", guideTitle: "4단계 · 마스터 융합 퍼즐", guideRule: "4단계에서는 모든 칸을 채우지 않으며, 조각이 놓이지 않은 빈칸은 0으로 계산됩니다. 주어진 조각으로 목표 합만 정확히 맞추세요.", guideStrategy: "목표 합이 큰 줄이나 별표(★×2) 칸이 있는 위치부터 조각이 지나가도록 설계해 보세요!" }
    ]
  },
  {
    id: 3, key: "tetromino", title: "테트로미노",
    tip: "테트로미노는 4칸짜리 조각이에요. [90° 돌리기]와 [좌우·상하 뒤집기]로 빈칸 모양과 맞춰보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "주어진 3조각을 돌리고 뒤집어 도형을 빈틈없이 완성하세요. (12칸)", guideTitle: "1단계 · 테트로미노 기본 규칙", guideRule: "4개의 정사각형이 이어진 테트로미노 3조각을 모두 사용해 12칸 도형을 채웁니다.", guideStrategy: "ㄱ자(L)나 ㅗ자(T)처럼 꺾인 조각을 구석 모서리에 먼저 끼워 맞추세요!" },
      { name: "2단계", count: 12, mission: "주어진 4조각을 돌리고 뒤집어 도형을 빈틈없이 완성하세요. (16칸)", guideTitle: "2단계 · 4조각 16칸 조합", guideRule: "4개의 테트로미노 조각을 회전·반전하여 16칸 도형을 완성합니다.", guideStrategy: "2×2 정사각형(O) 조각이 있다면 2×2 공간이 확보되는 위치부터 먼저 고정하세요!" },
      { name: "3단계", count: 12, mission: "제시된 5조각 중 알맞은 4조각만 골라 도형을 완성하세요. (16칸)", guideTitle: "3단계 · 5개 중 4조각 선별 추리", guideRule: "5개의 조각 중 4개만 사용하여 16칸 도형을 완성해야 합니다.", guideStrategy: "일자(I) 4칸 막대가 들어갈 자리가 있는지 먼저 확인하면 탈락할 조각을 쉽게 찾을 수 있습니다!" },
      { name: "4단계", count: 6, mission: "같은 모양 조각들을 회전·반전해 대칭 및 복합 도형을 완성하세요.", guideTitle: "4단계 · 동일 조각 대칭 조합", guideRule: "모양이 같은 조각 여러 개를 서로 다른 방향으로 돌려 대칭 도형을 완성합니다.", guideStrategy: "도형을 반으로 나누어 한쪽을 채운 뒤, 나머지 조각을 180° 회전하거나 뒤집어 대칭으로 배치해 보세요!" }
    ]
  },
  {
    id: 4, key: "pentomino", title: "펜토미노",
    tip: "펜토미노는 5칸짜리 조각이에요. 십자가(X)나 U자 조각처럼 특징이 뚜렷한 조각부터 자리를 잡아보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "주어진 3조각을 돌리고 뒤집어 도형을 빈틈없이 완성하세요. (15칸)", guideTitle: "1단계 · 펜토미노 기본 규칙", guideRule: "5개의 정사각형으로 이루어진 펜토미노 3조각을 모두 사용해 15칸 도형을 완성합니다.", guideStrategy: "각 조각에는 알파벳 별명(P, U, L, T, W 등)이 붙어 있어요. 구석의 1칸짜리 빈틈이 생기지 않도록 조심하세요!" },
      { name: "2단계", count: 12, mission: "주어진 4조각을 돌리고 뒤집어 도형을 빈틈없이 완성하세요. (20칸)", guideTitle: "2단계 · 4조각 20칸 공간 추리", guideRule: "4개의 펜토미노 조각을 모두 사용해 20칸 직사각형 또는 다각형을 채웁니다.", guideStrategy: "U자 조각 안쪽의 1칸 홈에는 튀어나온 꼭지가 있는 조각(P, T, L 등)을 맞물려 끼워 넣어야 합니다!" },
      { name: "3단계", count: 12, mission: "주어진 5조각 중 알맞은 4조각을 선택해 도형을 완성하세요. (20칸)", guideTitle: "3단계 · 5개 중 4조각 선택 추리", guideRule: "5개의 펜토미노 중 4개만 골라 20칸 도형을 완성합니다.", guideStrategy: "폭이 3칸 이상인 조각(X, T, W, U, F)이 목표 도형의 좁은 통로에 들어갈 수 있는지 먼저 점검하세요!" },
      { name: "4단계", count: 6, mission: "12조각 중 서로 다른 2조각씩을 사용해 같은 10칸 모양을 3가지 방법으로 완성하세요!", guideTitle: "4단계 · 트리플 3가지 해법 도전", guideRule: "세 개의 보드에 각각 서로 다른 펜토미노 2조각씩을 조합해 똑같은 모양 3개를 동시에 완성해야 합니다.", guideStrategy: "한 보드에서 사용한 조각은 다른 보드에서 중복 사용할 수 없습니다. 10칸을 5칸+5칸으로 가르는 세 가지 절단선을 떠올려 보세요!" }
    ]
  },
  {
    id: 5, key: "geoboard", title: "기하판",
    tip: "🟠 닿는 핀(꼭짓점+변 위 핀), 🟢 안에 있는 핀, 🟣 들어간 꼭짓점을 구분해 조건에 맞게 고무줄을 걸어보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "주어진 핀을 보고 도형을 완성할 마지막 핀을 고르세요.", guideTitle: "1단계 · 빠진 꼭짓점 찾기", guideRule: "주어진 번호 핀들을 보고 미션 조건에 맞는 도형을 완성할 나머지 핀을 선택합니다. (11~12번은 조건을 만족하는 핀을 모두 선택)", guideStrategy: "정사각형·평행사변형은 마주 보는 변의 가로·세로 칸 이동량이 서로 같다는 점을 이용해 마지막 꼭짓점을 찾아보세요!" },
      { name: "2단계", count: 12, mission: "빈 핀을 순서대로 누르고 첫 번째 핀을 다시 눌러 고무줄을 닫으세요.", guideTitle: "2단계 · 고무줄 하나로 도형 만들기", guideRule: "꼭짓점을 차례로 찍은 뒤 처음 시작한 핀을 다시 눌러 도형을 닫고 [정답 확인]을 누르세요.", guideStrategy: "변의 한가운데 지나는 핀도 '닿는 핀' 개수에 포함됩니다. 하단 실시간 핀 카운터를 확인하며 조절해 보세요!" },
      { name: "3단계", count: 12, mission: "제시된 도형을 바꾸거나 같은 조건의 다른 두 도형을 만드세요.", guideTitle: "3단계 · 도형 바꾸기와 다른 답 찾기", guideRule: "1~10번은 꼭짓점을 드래그하거나 새로 그려 도형 나를 완성하고, 11~12번은 두 판에 서로 다른 도형을 완성합니다.", guideStrategy: "꼭짓점 하나를 한 칸 옮길 때는 원래 꼭짓점을 원하는 핀으로 직접 드래그하면 편리합니다!" },
      { name: "4단계", count: 12, mission: "빨간 고무줄과 파란 고무줄이 서로 닿지 않게 두 도형을 만드세요.", guideTitle: "4단계 · 고무줄 두 개로 도형 만들기", guideRule: "빨간 고무줄과 파란 고무줄이 같은 핀을 공유하거나 교차하지 않도록 떨어뜨려 두 도형을 완성합니다.", guideStrategy: "빨간 도형을 먼저 닫아 완성하면 자동으로 파란 고무줄 모드로 전환됩니다. 두 도형의 닿는 핀·안쪽 핀 합계를 확인하세요!" }
    ]
  },
  {
    id: 6, key: "mirror", title: "거울 대칭",
    tip: "대칭선(접는 선)에서 떨어진 칸 수가 양쪽에서 똑같아야 해요. 대각선 접기는 가로와 세로가 서로 바뀝니다!",
    stages: [
      { name: "1단계", count: 12, mission: "가운데 세로선을 따라 접었을 때 겹치는 오른쪽 칸을 터치·드래그해 색칠하세요. (8×6)", guideTitle: "1단계 · 세로축 거울 대칭", guideRule: "파란색 세로선을 거울로 보았을 때 왼쪽 그림과 대칭이 되는 오른쪽 칸을 모두 색칠한 뒤 [정답 확인]을 누르세요.", guideStrategy: "접는 선 바로 옆 칸부터 한 칸, 두 칸 거리를 세어 반대편 같은 거리의 칸을 칠하면 실수하지 않습니다!" },
      { name: "2단계", count: 6, mission: "번호 순서(① → ② → ③)대로 종이를 연속으로 접었을 때 색칠된 칸이 겹치는 위치를 모두 칠하세요.", guideTitle: "2단계 · 연속 접기 추리 기초", guideRule: "①번 선으로 먼저 접어 대칭을 만들고, 그 결과 전체를 다시 ②번, ③번 선으로 차례대로 접어 최종 겹치는 칸을 찾습니다.", guideStrategy: "한 번에 암산하기 어렵다면 [💡 힌트] 버튼을 눌러 ①단계, ②단계 접힌 중간 모습을 차례로 확인해 보세요!" },
      { name: "3단계", count: 8, mission: "기준 위치와 접는 방향이 바뀌는 고난도 연속 접기 결과를 완성하세요. (16×8)", guideTitle: "3단계 · 다방향 연속 접기 심화", guideRule: "가로 접기와 세로 접기가 섞인 순서대로 모든 대칭 칸을 찾아 색칠합니다.", guideStrategy: "접을 때마다 색칠된 칸의 개수가 2배씩 늘어납니다. 총 칸 수가 2배 → 4배 → 8배가 되는지 세어보세요!" },
      { name: "4단계", count: 12, mission: "대각선을 따라 접었을 때 겹치는 칸을 색칠해 대칭을 완성하세요. (8×8)", guideTitle: "4단계 · 대각선 대칭 추리", guideRule: "기울어진 대각선을 기준으로 반대편 대칭 위치의 칸을 모두 색칠합니다.", guideStrategy: "대각선(↖↘) 대칭에서는 '오른쪽으로 2칸, 아래로 1칸' 떨어진 칸이 반대편에서는 '아래로 2칸, 오른쪽으로 1칸' 위치로 이동합니다!" },
      { name: "5단계", count: 14, mission: "대각선 대칭 심화(8×8)와 대형 픽셀 그림 대칭(12×12 · 16×16)을 완성하세요.", guideTitle: "5단계 · 대형 대칭 픽셀 아트", guideRule: "큰 격자에서 대칭축을 기준으로 숨겨진 그림의 나머지 절반을 완성합니다.", guideStrategy: "한 줄씩 위에서 아래로 내려오며 대칭축 기준 좌우 칸 수를 세어 드래그로 쭉 칠해 보세요!" }
    ]
  },
  {
    id: 7, key: "rotate", title: "도형 돌리기",
    tip: "시계방향 90° 회전하면 '위쪽 변 → 오른쪽 변, 오른쪽 변 → 아래쪽 변'으로 한 바퀴씩 돌아갑니다!",
    stages: [
      { name: "1단계", count: 12, mission: "왼쪽 격자의 색칠된 모양을 화살표 방향과 각도만큼 돌려 오른쪽 격자에 색칠하세요.", guideTitle: "1단계 · 색칠 칸 회전 이동", guideRule: "제시된 회전 방향(시계/반시계)과 각도(90°, 180°, 270°)만큼 격자 전체를 돌렸을 때 색칠되는 칸을 칠하세요.", guideStrategy: "격자 판 전체를 고개만 살짝 기울여 돌린다고 상상해 보세요. 왼쪽 위 모서리가 어디로 이동하는지 먼저 기준을 잡으세요!" },
      { name: "2단계", count: 12, mission: "왼쪽 모눈 위 다각형을 화살표 방향과 각도만큼 돌려 오른쪽 모눈의 꼭짓점을 이어 그리세요.", guideTitle: "2단계 · 다각형 선분 돌리기", guideRule: "오른쪽 모눈판의 격자점을 차례로 눌러 회전된 다각형의 모든 변을 연결한 뒤 [정답 확인]을 누르세요.", guideStrategy: "도형의 가장 긴 수직·수평 변이 90° 회전 후 수평·수직 변으로 바뀌는 것부터 먼저 그리면 나머지 꼭짓점이 쉽게 보입니다!" },
      { name: "3단계", count: 4, mission: "원래 모양에서 출발해 ① 시계 90° → ② 시계 180° → ③ 시계 270° 세 격자판을 차례로 완성하세요.", guideTitle: "3단계 · 연속 3단계 회전 완성", guideRule: "세 개의 격자판 모두에 각각 90°, 180°, 270° 회전한 다각형을 완성해야 합니다.", guideStrategy: "①번(90°)을 완성한 뒤, ①번 모양을 다시 시계방향으로 90° 돌리면 ②번(180°)이 됩니다!" },
      { name: "4단계", count: 12, mission: "모눈 한가운데 회전의 중심(●)을 기준으로 지정된 각도와 방향만큼 돌린 모양을 그리세요.", guideTitle: "4단계 · 중심점(●) 기준 회전", guideRule: "가운데 중심점(●)을 고정한 채 도형을 회전시킨 위치를 그립니다.", guideStrategy: "중심점(●)에서 각 꼭짓점까지 '오른쪽 몇 칸, 위 몇 칸' 떨어져 있는지 세어 90°씩 방향을 돌려 찍어보세요!" }
    ]
  },
  {
    id: 8, key: "congruent", title: "합동도형",
    tip: "합동은 돌리거나 뒤집었을 때 모양과 크기가 완전히 겹치는 도형이에요. 차지하는 칸 수부터 먼저 세어보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "기준 도형을 돌리거나 뒤집었을 때 모양과 크기가 완전히 겹치는 합동 도형을 고르세요.", guideTitle: "1단계 · 합동 조각 찾기", guideRule: "보기 ①~④ 중 기준 도형과 모양과 크기가 완전히 같은 도형 1개를 선택하세요.", guideStrategy: "먼저 격자 칸 수(넓이)가 다른 보기를 탈락시킨 뒤, 가장 긴 변의 길이와 직각·예각 모양을 비교하세요!" },
      { name: "2단계", count: 12, mission: "점판 위에 기준 도형과 모양과 크기가 같은 합동 도형을 직접 그리세요.", guideTitle: "2단계 · 합동 도형 직접 그리기", guideRule: "기준 도형을 평행 이동, 회전, 또는 뒤집기 한 합동 도형을 오른쪽 점판에 완성하세요.", guideStrategy: "기준 도형의 직각을 낀 두 변의 길이를 먼저 옮겨 그린 뒤 나머지 꼭짓점을 연결하면 정확합니다!" },
      { name: "3단계", count: 12, mission: "격자 도형의 점선을 눌러 똑같은 모양과 크기의 2개 합동 조각으로 나누세요.", guideTitle: "3단계 · 도형을 2개의 합동으로 나누기", guideRule: "전체 도형을 합동인 2개의 조각으로 나누는 경계선을 그어야 합니다.", guideStrategy: "전체 칸 수를 2로 나눈 값이 한 조각의 칸 수입니다. 도형의 한가운데 점을 기준으로 점대칭 선을 그어보세요!" },
      { name: "4단계", count: 12, mission: "격자 도형을 모양과 크기가 같은 3~4개의 합동 조각으로 분할하세요.", guideTitle: "4단계 · 3~4개 합동 조각 분할하기", guideRule: "전체 칸 수를 조각 수(3개 또는 4개)로 나눈 크기만큼 똑같은 모양이 나오도록 경계선을 그으세요.", guideStrategy: "튀어나온 구석 칸이 어떤 모양의 일부가 되어야 전체가 똑같이 나뉠지 먼저 한 조각의 틀을 정해보세요!" }
    ]
  },
  {
    id: 9, key: "perimeter", title: "도형의 둘레",
    tip: "도형 안쪽에서 서로 맞닿아 숨어버린 변은 둘레에 포함되지 않아요! 바깥 테두리 변만 콕콕 눌러 세어보세요.",
    stages: [
      { name: "1단계", count: 12, mission: "정사각형 조각으로 이루어진 도형의 바깥 둘레 길이를 세어 입력칸에 적으세요. (한 변 = 1)", guideTitle: "1단계 · 정사각형 도형의 둘레 구하기", guideRule: "도형의 가장 바깥쪽 테두리 변의 길이를 모두 더해 입력칸에 숫자를 적고 [정답 확인]을 누르세요.", guideStrategy: "계단 모양으로 들어간 안쪽 모서리의 변도 바깥 공기와 닿아 있다면 모두 둘레에 포함됩니다!" },
      { name: "2단계", count: 12, mission: "정삼각형 · 정육각형 조각 도형의 바깥 둘레 길이를 구해 입력칸에 적으세요. (한 변 = 1)", guideTitle: "2단계 · 삼각 · 육각 도형의 둘레 구하기", guideRule: "정삼각형 또는 정육각형 타일이 이어진 모양의 바깥 테두리 변 개수를 세어 입력합니다.", guideStrategy: "정육각형 두 개가 한 변을 맞대면 맞닿은 2변이 사라져 둘레가 6+6-2 = 10이 됩니다!" },
      { name: "3단계", count: 16, mission: "주어진 도형 주위의 점선 칸 중 한 곳을 눌러 분홍 조각 1개를 붙여 목표 둘레를 만드세요.", guideTitle: "3단계 · 조각 1개 붙여 목표 둘레 만들기", guideRule: "점선 후보 칸 중 알맞은 위치를 선택해 목표 둘레 길이를 정확히 맞춥니다.", guideStrategy: "기존 도형과 변을 1개만 맞대면 둘레가 늘어나고, 오목한 홈에 끼워 변을 2~3개 동시에 맞대면 둘레가 줄어듭니다!" },
      { name: "4단계", count: 12, mission: "정해진 개수의 타일로 목표 둘레를 갖는 서로 다른 모양 2개를 왼쪽·오른쪽 판에 각각 만드세요.", guideTitle: "4단계 · 같은 둘레 · 다른 모양 2개 구성", guideRule: "두 판 모두 타일 개수와 목표 둘레를 만족하되, 돌리거나 뒤집어도 서로 다른 모양이어야 합니다.", guideStrategy: "타일을 길쭉하게 한 줄로 이으면 둘레가 최대가 되고, 2×2처럼 뭉쳐서 붙이면 둘레가 작아집니다!" }
    ]
  },
  {
    id: 10, key: "area", title: "도형의 넓이",
    tip: "성냥개비 도형의 넓이를 셀 때는 [📐 보조 점선 보기]를 켜면 안쪽에 들어가는 단위 칸이 선명하게 보여요!",
    stages: [
      { name: "1단계", count: 12, mission: "작은 정사각형 1개의 넓이를 1이라 할 때, 성냥개비로 둘러싸인 도형의 넓이를 구하세요.", guideTitle: "1단계 · 성냥개비 도형 넓이 구하기 (사각)", guideRule: "성냥개비 테두리 안쪽에 들어가는 단위 정사각형의 개수를 세어 입력칸에 적으세요.", guideStrategy: "툴바의 [📐 보조 점선 보기]를 누르거나 도형 안쪽 칸을 터치하면 번호를 매기며 쉽게 셀 수 있습니다!" },
      { name: "2단계", count: 12, mission: "작은 정삼각형 1개의 넓이를 1이라 할 때, 성냥개비 도형의 넓이를 구하세요.", guideTitle: "2단계 · 성냥개비 도형 넓이 구하기 (삼각)", guideRule: "정삼각형 모눈 위 성냥개비 도형 안에 들어가는 단위 정삼각형 개수를 세어 입력합니다.", guideStrategy: "위를 향한 정삼각형(▲)과 아래를 향한 정삼각형(▼)을 각각 나누어 세어 더하면 실수하지 않습니다!" },
      { name: "3단계", count: 12, mission: "사각 모눈 위 성냥개비를 정해진 개수만큼 움직이거나 배치해 목표 넓이의 닫힌 도형을 만드세요.", guideTitle: "3단계 · 사각 성냥개비 넓이 조작 & 둘레·넓이 탐구", guideRule: "1~9번은 성냥개비를 정해진 개수만큼 움직여 목표 넓이를 만들고, 10~12번은 성냥개비 12개(둘레 12)를 모두 사용해 목표 넓이의 닫힌 도형을 만듭니다.", guideStrategy: "모서리의 성냥개비 2개를 안쪽으로 꺾어 접으면 둘레는 그대로인데 넓이만 1칸씩 줄어듭니다!" },
      { name: "4단계", count: 12, mission: "정삼각형 모눈 위 성냥개비를 정해진 개수만큼 움직여 목표 넓이의 닫힌 모양을 만드세요.", guideTitle: "4단계 · 삼각 성냥개비 넓이 조작", guideRule: "정해진 이동 횟수만큼 성냥개비를 옮겨 목표 넓이의 닫힌 다각형을 완성합니다.", guideStrategy: "큰 정삼각형이나 사다리꼴의 꼭짓점 2개를 안쪽으로 접어 넣으면 정삼각형 1칸만큼 넓이가 줄어듭니다!" }
    ]
  },
  {
    id: 11, key: "cube", title: "쌓기나무",
    tip: "뒤쪽에 가려져 보이지 않는 쌓기나무도 공중에 떠 있을 수 없으므로 아래층에 반드시 받치고 있어요!",
    stages: [
      { name: "1단계", count: 12, mission: "쌓기나무로 쌓은 입체 모양을 보고, 보이지 않는 아래층까지 포함한 전체 개수를 입력하세요.", guideTitle: "1단계 · 쌓기나무 전체 개수 세기", guideRule: "입체 그림을 보고 바닥에 숨은 쌓기나무까지 모두 세어 전체 개수를 입력합니다.", guideStrategy: "1층, 2층, 3층으로 층별로 나누어 세거나 [💡 힌트] 버튼을 눌러 층별 단면 분해도를 확인해 보세요!" },
      { name: "2단계", count: 12, mission: "입체 모양을 보고 오른쪽 위에서 본 모양(바닥 칸)에 각 자리의 층수를 숫자로 입력하세요.", guideTitle: "2단계 · 위에서 본 모양에 층수 적기", guideRule: "위에서 내려다본 바닥 설계도의 각 칸에 쌓인 높이(1, 2, 3층)를 입력하고 [정답 확인]을 누르세요.", guideStrategy: "앞줄과 오른쪽 줄의 높이를 먼저 적은 뒤, 가려진 뒤쪽 칸의 높이를 비교하세요!" },
      { name: "3단계", count: 8, mission: "입체 모양을 위 · 앞 · 옆(오른쪽)에서 바라본 모양을 각각 색칠하여 완성하세요.", guideTitle: "3단계 · 위 · 앞 · 옆에서 본 모양 그리기", guideRule: "세 방향에서 각각 바라보았을 때 보이는 칸을 눌러 색칠한 뒤 [정답 확인]을 누릅니다.", guideStrategy: "• 위: 바닥 위치 그대로\n• 앞: 각 세로줄 최대 층수\n• 옆: 각 가로줄 최대 층수만큼 색칠합니다!" },
      { name: "4단계", count: 8, mission: "층수가 적힌 바닥 설계도를 보고 오른쪽 3D 판에 쌓기나무를 똑같이 쌓아 올리세요.", guideTitle: "4단계 · 설계도 보고 직접 쌓기", guideRule: "오른쪽 입체 바닥의 칸을 터치할 때마다 1층씩 쌓입니다. 설계도의 숫자와 똑같은 높이로 쌓으세요.", guideStrategy: "설계도의 위쪽 줄이 입체 판의 뒤쪽, 아래쪽 줄이 앞쪽입니다!" },
      { name: "5단계", count: 8, mission: "위 · 앞 · 옆에서 본 모양 세 가지를 모두 만족하도록 쌓기나무를 직접 쌓아 올리세요!", guideTitle: "5단계 · 세 방향 모양 보고 추론 쌓기", guideRule: "제시된 위·앞·옆 모양 조건과 동시에 일치하도록 입체 판에 쌓기나무를 쌓습니다.", guideStrategy: "먼저 '위에서 본 모양' 위치에 모두 1층씩 깔아둔 뒤, '앞'과 '옆'에서 본 최대 높이에 맞게 층수를 올려보세요!" }
    ]
  },
  {
    id: 12, key: "net", title: "펼친그림",
    tip: "전개도를 접을 때는 기준이 되는 밑면 하나를 바닥에 고정해 두고, 양옆과 위아래 면을 하나씩 세워보세요!",
    stages: [
      { name: "1단계", count: 12, mission: "다음 4개의 펼친그림 중 접었을 때 면이 겹치지 않고 정육면체가 되는 것을 고르세요.", guideTitle: "1단계 · 정육면체 전개도 찾기", guideRule: "정사각형 6개로 이루어진 펼친그림 중 접었을 때 완벽한 정육면체가 되는 보기 1개를 고르세요.", guideStrategy: "정사각형 4개가 일렬로 길게 이어져 있을 때, 나머지 2개는 반드시 그 줄의 양쪽(위와 아래)에 하나씩 붙어 있어야 합니다!" },
      { name: "2단계", count: 12, mission: "펼친그림을 접어 정육면체를 만들었을 때, 표시된 면과 서로 마주 보는(평행한) 면을 찾으세요.", guideTitle: "2단계 · 마주 보는 면(평행면) 찾기", guideRule: "기준 면과 접었을 때 정반대편에서 마주 보게 되는 면을 선택합니다.", guideStrategy: "일렬로 놓인 칸에서는 '한 칸 건너뛴 면'이 마주 보는 면입니다!" },
      { name: "3단계", count: 12, mission: "정육면체 전개도를 접었을 때, 무늬와 화살표가 올바른 방향으로 만나는 전개도를 고르세요.", guideTitle: "3단계 · 무늬와 방향 일치 추리", guideRule: "입체 그림에 그려진 도형·화살표의 위치와 방향이 접었을 때 똑같이 나오는 전개도를 고릅니다.", guideStrategy: "화살표 머리(끝점)가 어느 면의 모서리를 가리키고 있는지 기준 면과의 인접 관계를 비교해 보세요!" },
      { name: "4단계", count: 12, mission: "전개도를 접었을 때 표시된 꼭짓점 또는 모서리와 서로 만나는 위치를 찾으세요.", guideTitle: "4단계 · 만나는 꼭짓점과 모서리 찾기", guideRule: "접었을 때 같은 위치에서 맞닿는 꼭짓점이나 모서리를 고릅니다.", guideStrategy: "전개도에서 90° 안쪽으로 꺾인 두 변(ㄱ자 모서리)은 접었을 때 항상 서로 맞붙게 됩니다!" },
      { name: "5단계", count: 12, mission: "직육면체 전개도에서 빠진 나머지 한 면의 알맞은 위치와 크기를 선택해 완성하세요.", guideTitle: "5단계 · 직육면체 빠진 면 채우기", guideRule: "직육면체는 마주 보는 세 쌍의 면이 각각 합동인 직사각형이어야 합니다.", guideStrategy: "이미 그려진 5개의 면 중 짝이 없는 1개의 면과 가로·세로 길이가 똑같은 직사각형이 들어갈 자리를 찾으세요!" }
    ]
  }
];

let activeTopic = "brick";
let activeStageIdx = 0;
let currentProblemIdx = 0;
const visitedStageSet = new Set();

let sessionConfig = {
  isStudentMode: false, isPreview: false, className: "자유 탐험",
  assignedTopic: null, allowedLevels: null, studentId: "", studentName: "", gasUrl: ""
};

let activeAttemptTracker = null;
let monitorPollTimer = null;
let monitorChannel = null;
try {
  if (typeof BroadcastChannel !== "undefined") {
    monitorChannel = new BroadcastChannel("shape_explorer_monitor");
    monitorChannel.onmessage = () => {
      const tm = document.getElementById("teacher-modal");
      if (tm && !tm.classList.contains("hidden")) renderMonitorDashboard();
    };
  }
} catch (e) {}

let brickState = { levelIdx: 0, problemIdx: 0, selectedPieceId: null, pieceOrientations: {}, placedPieces: [], solvedSet: new Set() };
let suTileState = { levelIdx: 0, problemIdx: 0, selectedPieceId: null, pieceCellsMap: {}, placedPieces: [], solvedSet: new Set() };
let tetroState = { levelIdx: 0, problemIdx: 0, selectedSlotIdx: null, pieceOrientations: {}, placedPieces: [], solvedSet: new Set() };
let pentoState = { levelIdx: 0, problemIdx: 0, selectedPieceId: null, pieceOrientations: {}, placedPieces: [], placedBoards: [[], [], []], solvedSet: new Set() };
let geoboardState = { levelIdx: 0, problemIdx: 0, selectedPins: [], solvedSet: new Set() };
let mirrorState = { levelIdx: 0, problemIdx: 0, userCells: new Set(), hintStep: 0, isPainting: false, paintMode: "add", solvedSet: new Set() };
let rotateState = { levelIdx: 0, problemIdx: 0, userCells: new Set(), isPainting: false, paintMode: "add", userEdges: [new Set(), new Set(), new Set()], activeNode: null, showGhostHint: false, solvedSet: new Set() };
let congruentState = { levelIdx: 0, problemIdx: 0, selectedChoice: null, userEdges: new Set(), solvedSet: new Set() };
let perimeterState = { levelIdx: 0, problemIdx: 0, countedEdges: new Set(), inputVal: "", attachedCell: null, builtBoards: [new Set(), new Set()], solvedSet: new Set() };
let areaState = { levelIdx: 0, problemIdx: 0, showAuxGrid: false, countedCells: new Set(), inputVal: "", initialEdges: new Set(), currentEdges: new Set(), holdingStick: false, solvedSet: new Set() };
let cubeState = { levelIdx: 0, problemIdx: 0, inputCount: "", showLayerHint: false, planInputs: [["", "", ""], ["", "", ""], ["", "", ""]], userViews: { top: new Set(), front: new Set(), side: new Set() }, userGrid: [[0, 0, 0], [0, 0, 0], [0, 0, 0]], solvedSet: new Set() };
let netState = { levelIdx: 0, problemIdx: 0, selectedChoice: null, solvedSet: new Set() };

function getTopicMetaByKey(topicKey) {
  return TOPICS_META.find(t => t.key === topicKey) || TOPICS_META[0];
}

function getTopicStateSolvedSet(topicKey) {
  const map = {
    brick: brickState.solvedSet, sutile: suTileState.solvedSet, tetromino: tetroState.solvedSet,
    pentomino: pentoState.solvedSet, geoboard: typeof geoState !== "undefined" ? geoState.solvedSet : geoboardState.solvedSet,
    mirror: mirrorState.solvedSet, rotate: rotateState.solvedSet, congruent: congruentState.solvedSet,
    perimeter: perimeterState.solvedSet, area: areaState.solvedSet, cube: cubeState.solvedSet, net: netState.solvedSet
  };
  return map[topicKey] || brickState.solvedSet;
}

function showToast(msg) {
  const box = document.getElementById("toast-box");
  if (!box) return;
  box.textContent = msg;
  box.classList.remove("hidden", "opacity-0");
  clearTimeout(box._timer);
  box._timer = setTimeout(() => {
    box.classList.add("opacity-0");
    setTimeout(() => box.classList.add("hidden"), 250);
  }, 2400);
}

function injectCommonWorkspaceLayout() {
  document.body.className = "workspace-body min-h-screen flex flex-col";
  const extraToolbarHtml = typeof getCustomToolbarButtons === "function" ? getCustomToolbarButtons() : "";

  document.body.innerHTML = `
    <header class="w-full bg-white/95 backdrop-blur-md border-b border-[#E5DEC9] sticky top-0 z-30 shrink-0">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 h-11 flex items-center justify-between gap-2">
        <div onclick="goHome()" title="도형 탐험대 홈으로 이동" class="flex items-center gap-2.5 cursor-pointer group">
          <div class="w-8 h-8 rounded-xl bg-gradient-to-br from-[#F97316] to-[#EA580C] flex items-center justify-center shadow-sm text-white group-hover:scale-105 transition">
            <svg class="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2L14.4 9.6L22 12L14.4 14.4L12 22L9.6 14.4L2 12L9.6 9.6L12 2Z"/>
            </svg>
          </div>
          <span class="text-lg sm:text-xl font-black tracking-tight text-[#2F2A24] group-hover:text-[#EA580C] transition">생각을 키워요</span>
          <span class="px-2.5 py-0.5 text-xs font-extrabold rounded-full bg-[#FFF0E5] text-[#C2410C] border border-[#FED7AA]">
            도형 탐험대
          </span>
        </div>

        <div class="flex items-center gap-2">
          <span id="student-profile-badge" class="hidden text-xs font-bold px-2.5 py-1 rounded-full bg-[#FFF0E5] text-[#C2410C] border border-[#FED7AA]">
            🎒 학생
          </span>
          <button id="btn-teacher-center" onclick="openTeacherModal('assign')"
            class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-extrabold shadow-2xs transition cursor-pointer active:scale-95">
            <span>🏫</span>
            <span>교사 관리</span>
          </button>
          <div class="flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#5C5346]">
            <span class="text-[#F59E0B]">★</span>
            <span>완료</span>
            <span id="header-solved-count" class="text-[#EA580C] font-extrabold">0</span>
            <span class="text-[#9C9283]">/ <span id="header-total-count">547</span></span>
          </div>
        </div>
      </div>
    </header>

    <section id="game-view" class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-4 py-2 md:h-[calc(100dvh-2.75rem)] md:overflow-hidden">
      <div class="flex flex-col md:flex-row gap-3 items-stretch h-full">

        <!-- 좌측 사이드바 (태블릿 브라우저 실제 뷰포트 560~650px에서도 하단 탐험 포인트가 100% 보이도록 최적화) -->
        <aside id="shape-sidebar" class="w-full md:w-[244px] lg:w-[260px] shrink-0 bg-white rounded-2xl border border-[#E5DEC9] p-2.5 flex flex-col justify-between gap-1.5 shadow-xs md:h-full md:max-h-full md:min-h-0 md:overflow-hidden">
          <div class="flex flex-col min-h-0 flex-1 overflow-hidden">
            <div class="flex items-center justify-between gap-1.5 mb-1 shrink-0">
              <button id="btn-go-home" onclick="goHome()"
                class="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-[#F7F3EA] hover:bg-[#EFE9DC] border border-[#E5DEC9] text-[11px] font-bold text-[#5C5346] transition cursor-pointer active:scale-95">
                <span>←</span>
                <span>메인으로</span>
              </button>
              <span id="game-topic-badge" class="px-2 py-0.5 rounded-md bg-[#FFF0E5] text-[#C2410C] text-[11px] font-extrabold shrink-0">주제 1</span>
            </div>

            <div class="flex items-center justify-between gap-2 mb-1.5 pb-1 border-b border-[#F3EFE6] shrink-0">
              <h2 id="game-topic-title" class="text-sm lg:text-base font-black text-[#2F2A24] tracking-tight truncate">창의력 블릭</h2>
              <span id="level-progress-text" class="text-[11px] font-extrabold text-[#EA580C] shrink-0">0 / 12 완료</span>
            </div>

            <div id="level-tabs" class="grid grid-cols-3 gap-1 mb-1.5 shrink-0"></div>

            <!-- 📖 규칙 & 필승 전략 버튼 -->
            <button onclick="openStageGuideModal(true)"
              class="w-full py-1 px-2 mb-1.5 rounded-lg bg-[#FEF9E7] hover:bg-[#FEF3C7] border border-[#FDE68A] text-[11px] font-extrabold text-[#B45309] flex items-center justify-center gap-1 transition cursor-pointer shrink-0">
              <span>📖</span>
              <span>규칙 &amp; 필승 전략</span>
            </button>

            <div class="flex flex-col min-h-0 flex-1 overflow-hidden">
              <div class="flex items-center justify-between mb-1 shrink-0">
                <span id="stage-desc-label" class="text-[11px] font-extrabold text-[#475569]">1단계:</span>
                <span id="level-rule-badge" class="text-[10px] font-extrabold text-[#C2410C] bg-[#FFF0E5] px-1.5 py-0.5 rounded border border-[#FED7AA]">도전</span>
              </div>
              <div id="problem-tabs" class="grid grid-cols-5 gap-1 overflow-y-auto pr-0.5 min-h-0 flex-1 content-start"></div>
            </div>
          </div>

          <!-- 하단 컴팩트 💡 탐험 포인트 (항상 하단에 고정 표시) -->
          <div class="pt-1.5 border-t border-[#F3EFE6] shrink-0">
            <div class="rounded-xl bg-[#FFF7F0] border border-[#FED7AA] px-2.5 py-1.5">
              <div class="text-[11px] font-extrabold text-[#C2410C] leading-tight mb-0.5">💡 탐험 포인트</div>
              <p id="wsTopicTip" class="text-[10.5px] text-[#5C4E40] leading-snug line-clamp-3"></p>
            </div>
          </div>
        </aside>

        <!-- 우측 메인 작업 영역 -->
        <div class="flex-1 bg-white rounded-3xl border border-[#E5DEC9] p-3 lg:p-4 flex flex-col gap-2.5 shadow-xs min-h-0">

          <!-- 상단 액션/도구 바 -->
          <div id="top-tray-bar" class="rounded-2xl bg-[#FFF3E8] border border-[#FCD9BD] px-3 py-2 flex flex-wrap items-center justify-between gap-2 shrink-0">
            <div class="flex items-center gap-2 flex-wrap flex-1 min-w-0">
              <span id="tray-instruction" class="px-2.5 py-1 rounded-lg bg-white border border-[#FCD9BD] text-xs font-extrabold text-[#C2410C] shrink-0">
                탐험 도구
              </span>
              <div id="pieces-tray" class="flex items-center gap-1.5 flex-wrap"></div>
            </div>

            <div class="flex items-center gap-1.5 shrink-0 flex-wrap">
              ${extraToolbarHtml}
              <button id="btn-rotate-cw" onclick="rotateSelectedPiece()" disabled
                class="hidden px-2.5 py-1.5 rounded-xl bg-white border border-[#FCD9BD] text-[#7C2D12] font-bold text-xs items-center gap-1 shadow-2xs transition disabled:opacity-40 disabled:cursor-not-allowed enabled:hover:bg-[#FFEDD5] enabled:border-[#FDBA74] enabled:active:scale-95 cursor-pointer">
                <span>⤵️</span> <span>90° 돌리기</span>
              </button>
              <button id="btn-flip-h" onclick="flipSelectedPiece('H')" disabled
                class="hidden px-2.5 py-1.5 rounded-xl bg-white border border-[#FCD9BD] text-[#7C2D12] font-bold text-xs items-center gap-1 shadow-2xs transition disabled:opacity-40 disabled:cursor-not-allowed enabled:hover:bg-[#FFEDD5] enabled:border-[#FDBA74] enabled:active:scale-95 cursor-pointer">
                <span>↔️</span> <span>좌우 뒤집기</span>
              </button>
              <button id="btn-flip-v" onclick="flipSelectedPiece('V')" disabled
                class="hidden px-2.5 py-1.5 rounded-xl bg-white border border-[#FCD9BD] text-[#7C2D12] font-bold text-xs items-center gap-1 shadow-2xs transition disabled:opacity-40 disabled:cursor-not-allowed enabled:hover:bg-[#FFEDD5] enabled:border-[#FDBA74] enabled:active:scale-95 cursor-pointer">
                <span>↕️</span> <span>상하 뒤집기</span>
              </button>
              <button id="btn-toggle-coords" onclick="toggleShowCoords()"
                class="hidden px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FFEDD5] border border-[#FCD9BD] text-[#9A3412] font-extrabold text-xs items-center gap-1 transition active:scale-95 cursor-pointer">
                <span>📍</span> <span id="btn-coords-label">좌표 표시</span>
              </button>
              <button id="btn-undo-point" onclick="undoLastGeoboardPoint()"
                class="hidden px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FFEDD5] border border-[#FCD9BD] text-[#7C2D12] font-bold text-xs items-center gap-1 transition active:scale-95 cursor-pointer">
                <span>↩️</span> <span>한 칸 뒤로</span>
              </button>
              <button id="btn-area-grid-toggle" onclick="toggleAreaAuxGrid()"
                class="hidden px-2.5 py-1.5 rounded-xl bg-white hover:bg-[#FFEDD5] border border-[#FCD9BD] text-[#9A3412] font-extrabold text-xs items-center gap-1 transition active:scale-95 cursor-pointer">
                <span>📐</span> <span id="btn-area-grid-label">보조 점선 보기</span>
              </button>
              <button id="btn-hint" onclick="handleTopicHintClick()"
                class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FEF3C7] hover:bg-[#FDE68A]/80 border border-[#FDE68A] text-xs font-extrabold text-[#B45309] transition cursor-pointer active:scale-95">
                <span>💡</span> <span>힌트</span>
              </button>
              <button id="btn-reset" onclick="resetCurrentBoard()"
                class="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white hover:bg-[#FFEDD5] border border-[#FCD9BD] text-xs font-extrabold text-[#C2410C] transition cursor-pointer active:scale-95">
                <span>🔄</span> <span>다시하기</span>
              </button>
              <button id="btn-topic-check" onclick="handleTopicManualCheck()"
                class="hidden inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs font-extrabold transition cursor-pointer shadow-xs active:scale-95">
                <span>✨</span> <span id="btn-check-label">정답 확인</span>
              </button>
            </div>
          </div>

          <!-- 문제 섹션 컨테이너 -->
          <div class="flex-1 rounded-2xl border-2 border-dashed border-[#E2DDD2] bg-[#FDFBF7]/85 p-3 lg:p-4 flex flex-col justify-between relative min-h-0 overflow-y-auto">
            <div class="flex flex-col gap-2 shrink-0">
              <div class="flex items-center justify-between gap-2">
                <h3 id="board-problem-label" class="text-lg lg:text-xl font-black text-[#EA580C] tracking-tight">1-1</h3>
                <span id="status-banner" class="px-3 py-1 rounded-full bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#6E6557]">
                  탐험 준비 완료
                </span>
              </div>

              <!-- 상단 노란색 미션 배너 강조 -->
              <div class="rounded-xl bg-[#FFFBEB] border-2 border-[#FCD34D] px-3.5 py-2 flex items-center gap-2 shadow-2xs">
                <span id="mission-badge" class="px-2 py-0.5 rounded-md bg-[#F59E0B] text-white text-[11px] font-black shrink-0">미션</span>
                <p id="wsMissionText" class="text-xs sm:text-sm font-extrabold text-[#78350F] leading-snug"></p>
              </div>

              <div id="feedback-box" class="hidden w-full px-3.5 py-1.5 rounded-xl border text-xs font-bold flex items-center gap-2">
                <span id="feedback-icon">💡</span>
                <span id="feedback-text">안내 메시지</span>
              </div>
            </div>

            <div id="board-viewport" class="flex-1 w-full flex flex-col md:flex-row items-center justify-center gap-4 sm:gap-6 my-auto py-1.5">
              <div id="puzzle-board-wrapper" class="flex items-center justify-center gap-4 flex-wrap"></div>
              <div id="side-answer-panel" class="hidden shrink-0"></div>
              <div id="sutile-count-callout" class="hidden shrink-0"></div>
            </div>

            <div id="live-metrics-bar" class="hidden w-full pt-1.5 border-t border-[#EFE5D5] flex flex-wrap items-center justify-center gap-2 text-xs shrink-0"></div>

            <div class="pt-1 flex items-center justify-between gap-2 shrink-0">
              <div id="wsFeedbackBox" class="text-xs font-extrabold px-3.5 py-1.5 rounded-xl hidden"></div>
              <div class="flex items-center gap-2 ml-auto">
                <button id="wsPrevBtn" onclick="goPrevProblem()"
                  class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#5C5346] disabled:opacity-40 transition cursor-pointer active:scale-95">
                  ← 이전 문제
                </button>
                <button id="wsNextBtn" onclick="goNextProblem()"
                  class="px-3.5 py-1.5 rounded-xl bg-white hover:bg-[#F7F3EA] border border-[#E5DEC9] text-xs font-bold text-[#5C5346] disabled:opacity-40 transition cursor-pointer active:scale-95">
                  다음 문제 →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <div id="drag-ghost"></div>

    <!-- 단계별 규칙 & 필승 전략 모달 -->
    <div id="stageGuideModal" class="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px] hidden items-center justify-center z-50 p-4">
      <div class="bg-white border-2 border-[#FED7AA] rounded-3xl max-w-lg w-full p-6 shadow-2xl animate-celebrate">
        <div class="flex items-center justify-between pb-3 mb-4 border-b border-[#EAE3D5]">
          <div class="flex items-center gap-2">
            <span class="px-2.5 py-1 rounded-lg bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] text-xs font-extrabold">📖 규칙 &amp; 필승 전략</span>
            <h3 id="stageGuideModalTitle" class="text-base sm:text-lg font-black text-[#2F2A24]"></h3>
          </div>
          <button onclick="closeStageGuideModal()" class="w-8 h-8 rounded-full bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] font-bold flex items-center justify-center cursor-pointer">✕</button>
        </div>
        <div class="space-y-3 text-xs sm:text-sm text-[#334155] leading-relaxed">
          <div class="p-3.5 rounded-2xl bg-[#FFF7F0] border border-[#FED7AA]">
            <div class="font-extrabold text-[#C2410C] mb-1">📌 기본 규칙</div>
            <p id="stageGuideModalRule" class="whitespace-pre-line"></p>
          </div>
          <div class="p-3.5 rounded-2xl bg-[#FFFBEB] border border-[#FDE68A]">
            <div class="font-extrabold text-[#B45309] mb-1">💡 탐험 필승 전략</div>
            <p id="stageGuideModalStrategy" class="whitespace-pre-line"></p>
          </div>
        </div>
        <div class="mt-5 pt-3 border-t border-[#EAE3D5] flex justify-end">
          <button onclick="closeStageGuideModal()" class="w-full sm:w-auto px-6 py-2.5 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white text-xs sm:text-sm font-extrabold transition cursor-pointer shadow-xs active:scale-95">
            알겠어요! 도전하기 ✨
          </button>
        </div>
      </div>
    </div>

    <!-- 정답 완료 축하 모달 -->
    <div id="success-modal" class="hidden fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div class="bg-white border-2 border-[#FED7AA] rounded-3xl max-w-md w-full p-6 text-center shadow-2xl animate-celebrate">
        <div class="w-14 h-14 mx-auto mb-3 rounded-full bg-[#FEF9E7] border border-[#FDE68A] flex items-center justify-center text-3xl shadow-2xs">
          🎉
        </div>
        <h3 class="text-xl font-black text-[#2F2A24] tracking-tight mb-1">참 잘했어요!</h3>
        <p id="modal-success-desc" class="text-xs sm:text-sm font-medium text-[#64748B] mb-4">
          모양을 빈틈없이 완성했습니다!
        </p>
        <div id="modal-reflection-box" class="hidden mb-4 p-3.5 rounded-2xl bg-[#FFF7F0] border border-[#FED7AA] text-left">
          <div class="text-xs font-extrabold text-[#C2410C] mb-1 flex items-center gap-1">
            <span>🤔</span> <span>생각을 넓혀 보아요!</span>
          </div>
          <p id="modal-reflection-text" class="text-xs sm:text-sm font-bold text-[#2F2A24] leading-snug"></p>
        </div>
        <div class="grid grid-cols-2 gap-2.5">
          <button onclick="closeSuccessModal()"
            class="py-3 px-4 rounded-2xl bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] font-extrabold text-xs sm:text-sm transition cursor-pointer active:scale-95">
            다시 보기
          </button>
          <button id="success-next-btn" onclick="goNextProblem()"
            class="py-3 px-4 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-xs sm:text-sm shadow-sm transition cursor-pointer active:scale-95 flex items-center justify-center gap-1">
            다음 문제 →
          </button>
        </div>
      </div>
    </div>

    <div id="toast-box" class="hidden fixed bottom-5 left-1/2 -translate-x-1/2 z-50 bg-[#2F2A24] text-white text-xs sm:text-sm font-bold px-4 py-2.5 rounded-full shadow-lg transition-opacity duration-200">
      알림 메시지
    </div>

    <button id="btn-exit-preview" onclick="exitStudentPreview()"
      class="hidden fixed bottom-4 right-4 z-50 px-3.5 py-2 rounded-full bg-[#2F2A24]/95 hover:bg-black text-white font-bold text-xs shadow-lg border border-[#7C5836] flex items-center gap-1.5 transition active:scale-95 cursor-pointer">
      <span>👩‍🏫</span> <span>교사 화면으로 복귀</span>
    </button>

    <div id="student-entry-modal" class="hidden fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4">
      <div class="bg-[#FCF9F2] border-2 border-[#EA580C] rounded-3xl max-w-md w-full p-6 shadow-2xl animate-celebrate">
        <div class="flex items-center gap-3 mb-4">
          <div class="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#F97316] to-[#EA580C] text-white flex items-center justify-center text-2xl shadow-xs">
            🎒
          </div>
          <div>
            <span id="entry-class-badge" class="text-[11px] font-extrabold px-2.5 py-0.5 rounded-full bg-[#FFF0E5] text-[#C2410C] border border-[#FED7AA]">
              도형 탐험 수업
            </span>
            <h3 class="text-xl font-black text-[#2F2A24] mt-0.5">탐험대원 입장하기</h3>
          </div>
        </div>
        <p class="text-xs sm:text-sm text-[#574B3E] mb-4 leading-relaxed">
          선생님이 배정한 <strong id="entry-assigned-summary" class="text-[#EA580C]">도형 탐험</strong> 과제를 시작합니다.<br>
          반·번호와 이름을 입력하고 시작 버튼을 눌러주세요!
        </p>
        <div class="flex flex-col gap-3 mb-5">
          <div>
            <label class="block text-xs font-bold text-[#5C4E42] mb-1">학번 (반 · 번호)</label>
            <input id="student-id-input" type="text" placeholder="예: 2반 5번"
              class="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#DFD3BE] focus:border-[#EA580C] focus:outline-none text-sm font-bold text-[#2F2A24]" />
          </div>
          <div>
            <label class="block text-xs font-bold text-[#5C4E42] mb-1">이름</label>
            <input id="student-name-input" type="text" placeholder="예: 김민준"
              onkeydown="if(event.key==='Enter') submitStudentEntry()"
              class="w-full px-3.5 py-2.5 rounded-xl bg-white border-2 border-[#DFD3BE] focus:border-[#EA580C] focus:outline-none text-sm font-bold text-[#2F2A24]" />
          </div>
        </div>
        <button onclick="submitStudentEntry()"
          class="w-full py-3 rounded-2xl bg-gradient-to-r from-[#F97316] to-[#EA580C] hover:from-[#EA580C] hover:to-[#C2410C] text-white font-extrabold text-base shadow-md transition active:scale-95 cursor-pointer">
          🧭 탐험 시작하기
        </button>
      </div>
    </div>

    <div id="teacher-modal" class="hidden fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-3 sm:p-5">
      <div class="bg-[#FCF9F2] border-2 border-[#E5DEC9] rounded-3xl max-w-5xl w-full max-h-[92vh] flex flex-col shadow-2xl overflow-hidden animate-celebrate">
        <div class="bg-gradient-to-r from-[#FFF3E8] to-[#FEF9E7] border-b border-[#E5DEC9] px-5 py-3.5 flex items-center justify-between gap-2 shrink-0">
          <div class="flex items-center gap-2.5">
            <span class="text-2xl">🏫</span>
            <div>
              <h3 class="text-lg sm:text-xl font-black text-[#2F2A24] leading-tight">교사 수업 관리 센터</h3>
              <p class="text-xs text-[#6B5A45]">주제·단계 잠금 링크를 생성하고 학생 해결 과정을 실시간 모니터링합니다</p>
            </div>
          </div>
          <button onclick="closeTeacherModal()"
            class="w-9 h-9 rounded-xl bg-white hover:bg-rose-50 border border-[#DFD3BE] text-[#6E5D4F] hover:text-rose-600 font-bold text-base flex items-center justify-center transition cursor-pointer">
            ✕
          </button>
        </div>

        <div class="bg-[#F7F3EA] border-b border-[#E5DEC9] px-5 pt-2.5 flex items-center gap-2 shrink-0">
          <button id="tab-btn-assign" onclick="switchTeacherTab('assign')"
            class="px-4 py-2 rounded-t-xl font-extrabold text-sm border-t border-x transition bg-white text-[#EA580C] border-[#E5DEC9] cursor-pointer">
            🔗 ① 수업 배정 및 학생 링크 생성
          </button>
          <button id="tab-btn-monitor" onclick="switchTeacherTab('monitor')"
            class="px-4 py-2 rounded-t-xl font-extrabold text-sm border-t border-x transition bg-[#EAE0CE] text-[#6E5D4F] border-transparent hover:bg-white/60 cursor-pointer">
            📊 ② 학생 해결과정 모니터링
          </button>
        </div>

        <div id="teacher-panel-assign" class="p-5 overflow-y-auto flex-1 flex flex-col gap-4 bg-white">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div class="bg-[#FAF6EE] border border-[#DFD3BE] rounded-2xl p-4 flex flex-col gap-3">
              <h4 class="text-base font-extrabold text-[#2F2A24]">1️⃣ 수업 범위 지정</h4>
              <div>
                <label class="block text-xs font-bold text-[#6E5D4F] mb-1">학급 / 수업명</label>
                <input id="assign-class-input" type="text" value="도형 탐험 수업 1교시" oninput="updateGeneratedStudentUrl()"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-[#D4C5AE] focus:border-[#EA580C] focus:outline-none text-sm font-bold text-[#2F2A24]" />
              </div>
              <div>
                <label class="block text-xs font-bold text-[#6E5D4F] mb-1">도형 탐험 주제 선택</label>
                <select id="assign-topic-select" onchange="onAssignTopicChange()"
                  class="w-full px-3 py-2 rounded-xl bg-white border border-[#D4C5AE] focus:border-[#EA580C] focus:outline-none text-sm font-bold text-[#2F2A24]">
                </select>
              </div>
              <div>
                <div class="flex items-center justify-between mb-1.5">
                  <label class="text-xs font-bold text-[#6E5D4F]">허용할 단계 선택 (체크된 단계만 학생에게 노출)</label>
                  <div class="flex items-center gap-1.5 text-[11px] font-bold">
                    <button type="button" onclick="toggleAllAssignLevels(true)" class="text-[#EA580C] hover:underline cursor-pointer">전체 선택</button>
                    <span class="text-slate-300">|</span>
                    <button type="button" onclick="toggleAllAssignLevels(false)" class="text-slate-500 hover:underline cursor-pointer">전체 해제</button>
                  </div>
                </div>
                <div id="assign-levels-box" class="grid grid-cols-1 sm:grid-cols-2 gap-2 bg-white border border-[#DFD3BE] rounded-xl p-3"></div>
              </div>
            </div>

            <div class="bg-[#FFF7F0] border border-[#FED7AA] rounded-2xl p-4 flex flex-col justify-between gap-3">
              <div class="flex flex-col gap-3">
                <div class="flex items-center justify-between">
                  <h4 class="text-base font-extrabold text-[#2F2A24]">2️⃣ 구글 시트 연동 & 학생 링크</h4>
                  <span id="assign-code-badge" class="text-xs font-extrabold px-2.5 py-1 rounded-full bg-[#EA580C] text-white">
                    수업코드 #GEO-1
                  </span>
                </div>
                <div class="bg-white border border-[#FED7AA] rounded-xl p-2.5">
                  <div class="flex items-center justify-between mb-1">
                    <label class="text-[11px] font-bold text-[#C2410C]">🌐 Google Apps Script 웹앱 URL (선택)</label>
                    <span id="gas-status-badge" class="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600">미연결 (로컬 저장)</span>
                  </div>
                  <input id="assign-gas-url" type="url" oninput="onGasUrlInput(this.value)"
                    placeholder="https://script.google.com/macros/s/.../exec"
                    class="w-full px-2.5 py-1.5 rounded-lg bg-[#FAF6EE] border border-[#D4C5AE] focus:border-[#EA580C] focus:outline-none text-xs font-mono text-slate-700" />
                </div>
                <div>
                  <label class="block text-[11px] font-bold text-[#6E5D4F] mb-1">생성된 학생 전용 접속 URL</label>
                  <textarea id="generated-student-url" rows="2" readonly
                    class="w-full p-2.5 rounded-xl bg-white border border-[#FED7AA] text-xs font-mono text-slate-700 focus:outline-none resize-none"></textarea>
                </div>
              </div>

              <div class="flex flex-col sm:flex-row gap-2 pt-1">
                <button onclick="copyGeneratedStudentUrl()"
                  class="flex-1 py-2.5 px-4 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-sm shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer">
                  <span>📋</span> <span>학생 링크 복사</span>
                </button>
                <button onclick="previewStudentMode()"
                  class="flex-1 py-2.5 px-4 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white font-extrabold text-sm shadow-xs flex items-center justify-center gap-1.5 transition active:scale-95 cursor-pointer">
                  <span>🎒</span> <span>학생 화면 미리보기</span>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div id="teacher-panel-monitor" class="hidden p-5 overflow-y-auto flex-1 flex flex-col gap-4 bg-white">
          <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div class="bg-[#FAF6EE] border border-[#DFD3BE] rounded-2xl p-3">
              <div class="text-xs font-bold text-[#7A6B5D]">참여 학생 수</div>
              <div id="mon-stat-students" class="text-2xl font-extrabold text-[#2F2A24] mt-0.5">0명</div>
            </div>
            <div class="bg-emerald-50 border border-emerald-200 rounded-2xl p-3">
              <div class="text-xs font-bold text-emerald-700">완료된 문항 기록</div>
              <div id="mon-stat-completed" class="text-2xl font-extrabold text-emerald-700 mt-0.5">0건 (0%)</div>
            </div>
            <div class="bg-amber-50 border border-amber-200 rounded-2xl p-3">
              <div class="text-xs font-bold text-amber-700">현재 풀이 중</div>
              <div id="mon-stat-inprogress" class="text-2xl font-extrabold text-amber-700 mt-0.5">0건</div>
            </div>
            <div class="bg-rose-50 border border-rose-200 rounded-2xl p-3">
              <div class="text-xs font-bold text-rose-700">🔴 도움 필요 (시도5+ / 힌트2+)</div>
              <div id="mon-stat-help" class="text-2xl font-extrabold text-rose-600 mt-0.5">0건</div>
            </div>
          </div>

          <div class="flex flex-wrap items-center justify-between gap-2 bg-[#FAF6EE] border border-[#DFD3BE] rounded-2xl p-3">
            <div class="flex flex-wrap items-center gap-2">
              <select id="mon-filter-topic" onchange="renderMonitorDashboard()"
                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#D4C5AE] text-xs font-bold text-[#2F2A24]">
                <option value="all">전체 주제</option>
              </select>
              <select id="mon-filter-status" onchange="renderMonitorDashboard()"
                class="px-2.5 py-1.5 rounded-xl bg-white border border-[#D4C5AE] text-xs font-bold text-[#2F2A24]">
                <option value="all">전체 상태</option>
                <option value="help">🔴 도움필요만</option>
                <option value="solving">🟡 풀이중만</option>
                <option value="done">🟢 완료만</option>
              </select>
            </div>
            <div class="flex flex-wrap items-center gap-1.5">
              <button id="btn-sync-gas" onclick="syncMonitorLogsFromGas(true)"
                class="hidden px-3 py-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-bold text-xs transition active:scale-95 cursor-pointer">
                🔄 구글 시트 새로고침
              </button>
              <button onclick="generateSampleMonitorLogs()"
                class="px-3 py-1.5 rounded-xl bg-sky-50 hover:bg-sky-100 border border-sky-200 text-sky-800 font-bold text-xs transition active:scale-95 cursor-pointer">
                🧪 샘플 학생 데이터 생성
              </button>
              <button onclick="exportMonitorLogsCsv()"
                class="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs transition active:scale-95 cursor-pointer">
                📥 CSV 엑셀 다운로드
              </button>
              <button onclick="clearMonitorLogs()"
                class="px-3 py-1.5 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 font-bold text-xs transition active:scale-95 cursor-pointer">
                🗑️ 기록 초기화
              </button>
            </div>
          </div>

          <div class="border border-[#DFD3BE] rounded-2xl overflow-x-auto bg-white">
            <table class="w-full text-left border-collapse text-xs">
              <thead>
                <tr class="bg-[#F4EDE0] border-b border-[#DFD3BE] text-[#5C4E42] font-bold">
                  <th class="py-2.5 px-3">상태</th>
                  <th class="py-2.5 px-3">학번 · 이름</th>
                  <th class="py-2.5 px-3">수업명</th>
                  <th class="py-2.5 px-3">주제 · 단계 · 문항</th>
                  <th class="py-2.5 px-3 text-center">시도/배치</th>
                  <th class="py-2.5 px-3 text-center">다시하기</th>
                  <th class="py-2.5 px-3 text-center">힌트</th>
                  <th class="py-2.5 px-3 text-center">소요시간</th>
                  <th class="py-2.5 px-3">최근 활동</th>
                </tr>
              </thead>
              <tbody id="mon-logs-tbody" class="divide-y divide-[#EFE6D5]"></tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  `;
}

function openStageGuideModal(forceOpen = false) {
  const topicMeta = getTopicMetaByKey(activeTopic);
  const stageIdx = getCurrentStageIndex();
  const key = `${activeTopic}_${stageIdx}`;
  if (!forceOpen && visitedStageSet.has(key)) return;
  visitedStageSet.add(key);

  const stage = topicMeta.stages[stageIdx] || topicMeta.stages[0];
  document.getElementById("stageGuideModalTitle").textContent = stage.guideTitle || `${stage.name} 규칙 & 필승 전략`;
  document.getElementById("stageGuideModalRule").textContent = stage.guideRule || stage.mission;
  document.getElementById("stageGuideModalStrategy").textContent = stage.guideStrategy || topicMeta.tip;

  const modal = document.getElementById("stageGuideModal");
  modal.classList.remove("hidden");
  modal.classList.add("flex");
}

function closeStageGuideModal() {
  const modal = document.getElementById("stageGuideModal");
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function saveProgressToStorage() {
  try {
    const geoSolved = typeof geoState !== "undefined" ? Array.from(geoState.solvedSet) : Array.from(geoboardState.solvedSet);
    const payload = {
      brick: Array.from(brickState.solvedSet),
      sutile: Array.from(suTileState.solvedSet),
      tetromino: Array.from(tetroState.solvedSet),
      pentomino: Array.from(pentoState.solvedSet),
      geoboard: geoSolved,
      mirror: Array.from(mirrorState.solvedSet),
      rotate: Array.from(rotateState.solvedSet),
      congruent: Array.from(congruentState.solvedSet),
      perimeter: Array.from(perimeterState.solvedSet),
      area: Array.from(areaState.solvedSet),
      cube: Array.from(cubeState.solvedSet),
      net: Array.from(netState.solvedSet)
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (e) {}
}

function loadProgressFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return;
    const data = JSON.parse(raw);
    if (Array.isArray(data.brick)) brickState.solvedSet = new Set(data.brick);
    if (Array.isArray(data.sutile)) suTileState.solvedSet = new Set(data.sutile);
    if (Array.isArray(data.tetromino)) tetroState.solvedSet = new Set(data.tetromino);
    if (Array.isArray(data.pentomino)) pentoState.solvedSet = new Set(data.pentomino);
    if (Array.isArray(data.geoboard)) {
      geoboardState.solvedSet = new Set(data.geoboard);
      if (typeof geoState !== "undefined") geoState.solvedSet = new Set(data.geoboard);
    }
    if (Array.isArray(data.mirror)) mirrorState.solvedSet = new Set(data.mirror);
    if (Array.isArray(data.rotate)) rotateState.solvedSet = new Set(data.rotate);
    if (Array.isArray(data.congruent)) congruentState.solvedSet = new Set(data.congruent);
    if (Array.isArray(data.perimeter)) perimeterState.solvedSet = new Set(data.perimeter);
    if (Array.isArray(data.area)) areaState.solvedSet = new Set(data.area);
    if (Array.isArray(data.cube)) cubeState.solvedSet = new Set(data.cube);
    if (Array.isArray(data.net)) netState.solvedSet = new Set(data.net);
  } catch (e) {}
}

function getTotalProblemCount() {
  if (sessionConfig.isStudentMode && sessionConfig.assignedTopic && Array.isArray(sessionConfig.allowedLevels)) {
    const meta = getTopicMetaByKey(sessionConfig.assignedTopic);
    return sessionConfig.allowedLevels.reduce((acc, lIdx) => acc + (meta.stages[lIdx] ? meta.stages[lIdx].count : 0), 0);
  }
  return TOPICS_META.reduce((sum, t) => sum + t.stages.reduce((a, s) => a + s.count, 0), 0);
}

function updateGlobalSolvedHeader() {
  let solved = 0;
  if (sessionConfig.isStudentMode && sessionConfig.assignedTopic && Array.isArray(sessionConfig.allowedLevels)) {
    const sSet = getTopicStateSolvedSet(sessionConfig.assignedTopic);
    const allowedSet = new Set(sessionConfig.allowedLevels);
    sSet.forEach(k => {
      const lIdx = Number(String(k).split("-")[0]);
      if (allowedSet.has(lIdx)) solved++;
    });
  } else {
    solved = TOPICS_META.reduce((sum, t) => sum + getTopicStateSolvedSet(t.key).size, 0);
  }
  const elSolved = document.getElementById("header-solved-count");
  const elTotal = document.getElementById("header-total-count");
  if (elSolved) elSolved.textContent = solved;
  if (elTotal) elTotal.textContent = getTotalProblemCount();
  saveProgressToStorage();
}

function getCurrentStageIndex() {
  const stateMap = {
    brick: brickState, sutile: suTileState, tetromino: tetroState, pentomino: pentoState,
    geoboard: typeof geoState !== "undefined" ? geoState : geoboardState,
    mirror: mirrorState, rotate: rotateState, congruent: congruentState,
    perimeter: perimeterState, area: areaState, cube: cubeState, net: netState
  };
  return (stateMap[activeTopic] && stateMap[activeTopic].levelIdx) || 0;
}

function getCurrentProblemIndex() {
  const stateMap = {
    brick: brickState, sutile: suTileState, tetromino: tetroState, pentomino: pentoState,
    geoboard: typeof geoState !== "undefined" ? geoState : geoboardState,
    mirror: mirrorState, rotate: rotateState, congruent: congruentState,
    perimeter: perimeterState, area: areaState, cube: cubeState, net: netState
  };
  return (stateMap[activeTopic] && stateMap[activeTopic].problemIdx) || 0;
}

function goHome() {
  if (sessionConfig.isStudentMode) {
    showToast("선생님이 배정한 수업 화면에서는 메인 목록으로 이동할 수 없어요!");
    return;
  }
  window.location.href = "home.html";
}

function goMainHub() { goHome(); }

function openTopic(topicKey) {
  activeTopic = topicKey || activeTopic;
  const meta = getTopicMetaByKey(activeTopic);
  const badgeEl = document.getElementById("game-topic-badge");
  const titleEl = document.getElementById("game-topic-title");
  const tipEl = document.getElementById("wsTopicTip");
  if (badgeEl) badgeEl.textContent = `주제 ${meta.id}`;
  if (titleEl) titleEl.textContent = meta.title;
  if (tipEl) tipEl.textContent = meta.tip;

  const startLevel = (sessionConfig.isStudentMode && Array.isArray(sessionConfig.allowedLevels) && sessionConfig.allowedLevels.length > 0)
    ? sessionConfig.allowedLevels[0] : 0;

  loadTopicProblemByIndex(startLevel, 0, true);
}

function loadTopicProblemByIndex(lIdx, pIdx, isStageEntry = false) {
  const prevStage = getCurrentStageIndex();
  activeStageIdx = lIdx;
  currentProblemIdx = pIdx;

  if (activeTopic === "brick" && typeof loadBrickProblem === "function") loadBrickProblem(lIdx, pIdx);
  else if (activeTopic === "sutile" && typeof loadSuTileProblem === "function") loadSuTileProblem(lIdx, pIdx);
  else if (activeTopic === "tetromino" && typeof loadTetroProblem === "function") loadTetroProblem(lIdx, pIdx);
  else if (activeTopic === "pentomino" && typeof loadPentoProblem === "function") loadPentoProblem(lIdx, pIdx);
  else if (activeTopic === "geoboard" && typeof loadGeoboardProblem === "function") loadGeoboardProblem(lIdx, pIdx);
  else if (activeTopic === "mirror" && typeof loadMirrorProblem === "function") loadMirrorProblem(lIdx, pIdx);
  else if (activeTopic === "rotate" && typeof loadRotateProblem === "function") loadRotateProblem(lIdx, pIdx);
  else if (activeTopic === "congruent" && typeof loadCongruentProblem === "function") loadCongruentProblem(lIdx, pIdx);
  else if (activeTopic === "perimeter" && typeof loadPerimeterProblem === "function") loadPerimeterProblem(lIdx, pIdx);
  else if (activeTopic === "area" && typeof loadAreaProblem === "function") loadAreaProblem(lIdx, pIdx);
  else if (activeTopic === "cube" && typeof loadCubeProblem === "function") loadCubeProblem(lIdx, pIdx);
  else if (activeTopic === "net" && typeof loadNetProblem === "function") loadNetProblem(lIdx, pIdx);

  if (isStageEntry || prevStage !== lIdx) {
    openStageGuideModal(false);
  }
}

function renderLevelAndProblemTabs() {
  const meta = getTopicMetaByKey(activeTopic);
  const curL = getCurrentStageIndex();
  const curP = getCurrentProblemIndex();
  const solvedSet = getTopicStateSolvedSet(activeTopic);

  const allowedLevels = (sessionConfig.isStudentMode && Array.isArray(sessionConfig.allowedLevels))
    ? sessionConfig.allowedLevels
    : meta.stages.map((_, idx) => idx);

  document.getElementById("level-tabs").innerHTML = meta.stages.map((st, idx) => {
    const isLocked = !allowedLevels.includes(idx);
    const active = idx === curL;
    return `
      <button onclick="loadTopicProblemByIndex(${idx}, 0, true)" ${isLocked ? "disabled" : ""}
        class="py-1 px-1 rounded-xl text-xs font-extrabold transition ${
          isLocked
            ? "bg-slate-100 text-slate-300 border border-slate-200 cursor-not-allowed"
            : active
            ? "bg-[#EA580C] text-white shadow-xs cursor-pointer"
            : "bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] border border-[#E5DEC9] cursor-pointer"
        }">
        ${isLocked ? "🔒" : st.name}
      </button>
    `;
  }).join("");

  const curStage = meta.stages[curL] || meta.stages[0];
  let solvedInLevel = 0;
  for (let i = 0; i < curStage.count; i++) {
    if (solvedSet.has(`${curL}-${i}`)) solvedInLevel++;
  }

  document.getElementById("level-progress-text").textContent = `${solvedInLevel} / ${curStage.count} 완료`;
  document.getElementById("stage-desc-label").textContent = `${curStage.name}:`;

  const headingEl = document.getElementById("board-problem-label");
  if (headingEl) headingEl.textContent = `${curL + 1}-${curP + 1}`;

  const missionEl = document.getElementById("wsMissionText");
  if (missionEl) {
    const customMission = typeof getCustomProblemMission === "function" ? getCustomProblemMission(curL, curP) : null;
    missionEl.textContent = customMission || curStage.mission;
  }

  let qHtml = "";
  for (let idx = 0; idx < curStage.count; idx++) {
    const active = idx === curP;
    const solved = solvedSet.has(`${curL}-${idx}`);
    let btnClass = "bg-[#F7F3EA] hover:bg-[#EFE9DC] text-[#5C5346] border border-[#E5DEC9]";
    if (active) {
      btnClass = "bg-[#EA580C] text-white ring-2 ring-[#FDBA74] shadow-xs";
    } else if (solved) {
      btnClass = "bg-[#FFF0E5] text-[#C2410C] border border-[#FDBA74]";
    }
    qHtml += `
      <button onclick="loadTopicProblemByIndex(${curL}, ${idx}, false)"
        class="h-6 lg:h-7 rounded-full text-[11px] font-extrabold transition cursor-pointer flex items-center justify-center ${btnClass}">
        ${solved && !active ? "✓" : idx + 1}
      </button>
    `;
  }
  document.getElementById("problem-tabs").innerHTML = qHtml;

  const prevBtn = document.getElementById("wsPrevBtn");
  const nextBtn = document.getElementById("wsNextBtn");
  if (prevBtn) prevBtn.disabled = curP <= 0;
  if (nextBtn) nextBtn.disabled = curP + 1 >= curStage.count;
}

function openTopicSuccessModal(descText, reflectionText = null) {
  const meta = getTopicMetaByKey(activeTopic);
  const curL = getCurrentStageIndex();
  const curP = getCurrentProblemIndex();
  const curStage = meta.stages[curL];

  const isLastStage = (sessionConfig.isStudentMode && Array.isArray(sessionConfig.allowedLevels))
    ? curL === sessionConfig.allowedLevels[sessionConfig.allowedLevels.length - 1]
    : curL >= meta.stages.length - 1;
  const isFinalProblem = (curP + 1 >= curStage.count) && isLastStage;

  const descEl = document.getElementById("modal-success-desc");
  if (descEl) descEl.textContent = descText || `${curL + 1}-${curP + 1} 문제를 완벽하게 해결했어요!`;

  const refBox = document.getElementById("modal-reflection-box");
  const refTxt = document.getElementById("modal-reflection-text");
  if (refBox && refTxt) {
    if (reflectionText) {
      refTxt.textContent = reflectionText;
      refBox.classList.remove("hidden");
    } else {
      refBox.classList.add("hidden");
    }
  }

  const nextBtn = document.getElementById("success-next-btn");
  if (nextBtn) {
    if (isFinalProblem) {
      nextBtn.innerHTML = `<span>🏠</span> <span>메인으로</span>`;
      nextBtn.className = "py-3 px-4 rounded-2xl bg-[#F59E0B] hover:bg-[#D97706] text-white font-extrabold text-xs sm:text-sm shadow-sm transition cursor-pointer active:scale-95 flex items-center justify-center gap-1.5";
      nextBtn.innerHTML = sessionConfig.isStudentMode ? `<span>📚</span> <span>다음 수업 선택</span>` : `<span>🏠</span> <span>메인으로</span>`;
      nextBtn.onclick = () => {
        closeSuccessModal();
        if (!sessionConfig.isStudentMode) {
          window.location.href = "home.html";
        } else {
          const d = new URLSearchParams(window.location.search).get("date") || "";
          window.location.href = d ? `../index.html?today=${encodeURIComponent(d)}` : "../index.html";
        }
      };
    } else {
      nextBtn.textContent = "다음 문제 →";
      nextBtn.className = "py-3 px-4 rounded-2xl bg-[#EA580C] hover:bg-[#C2410C] text-white font-extrabold text-xs sm:text-sm shadow-sm transition cursor-pointer active:scale-95 flex items-center justify-center gap-1";
      nextBtn.onclick = goNextProblem;
    }
  }

  document.getElementById("success-modal").classList.remove("hidden");
}

function closeSuccessModal() {
  if (typeof celebrationTimer !== "undefined") clearTimeout(celebrationTimer);
  document.getElementById("success-modal").classList.add("hidden");
}

function goPrevProblem() {
  const curL = getCurrentStageIndex();
  const curP = getCurrentProblemIndex();
  if (curP > 0) loadTopicProblemByIndex(curL, curP - 1, false);
}

function goNextProblem() {
  closeSuccessModal();
  const meta = getTopicMetaByKey(activeTopic);
  const curL = getCurrentStageIndex();
  const curP = getCurrentProblemIndex();
  const curStage = meta.stages[curL];

  if (curP + 1 < curStage.count) {
    loadTopicProblemByIndex(curL, curP + 1, false);
  } else if (sessionConfig.isStudentMode && Array.isArray(sessionConfig.allowedLevels)) {
    const pos = sessionConfig.allowedLevels.indexOf(curL);
    if (pos >= 0 && pos + 1 < sessionConfig.allowedLevels.length) {
      loadTopicProblemByIndex(sessionConfig.allowedLevels[pos + 1], 0, true);
    }
  } else if (curL + 1 < meta.stages.length) {
    loadTopicProblemByIndex(curL + 1, 0, true);
  } else if (!sessionConfig.isStudentMode) {
    window.location.href = "home.html";
  }
}

function handleTopicHintClick() {
  if (activeTopic === "geoboard" && typeof showGeoboardHint === "function") showGeoboardHint();
  else if (typeof showHint === "function") showHint();
}

function handleTopicManualCheck() {
  if (activeTopic === "mirror" && typeof checkMirrorManual === "function") checkMirrorManual();
  else if (activeTopic === "rotate" && typeof checkRotateManual === "function") checkRotateManual();
  else if (activeTopic === "cube" && typeof checkCubeManual === "function") checkCubeManual();
  else if (activeTopic === "geoboard" && typeof checkCurrentGeoboardProblem === "function") checkCurrentGeoboardProblem();
  else if (activeTopic === "congruent" && typeof checkCongruentManual === "function") checkCongruentManual();
  else if (activeTopic === "net" && typeof checkNetManual === "function") checkNetManual();
}

function loadMonitorLogs() { try { return JSON.parse(localStorage.getItem(LOGS_STORAGE_KEY) || "[]"); } catch (e) { return []; } }
function saveMonitorLogs(logs) {
  try {
    localStorage.setItem(LOGS_STORAGE_KEY, JSON.stringify(logs));
    if (monitorChannel) monitorChannel.postMessage({ type: "logs_updated" });
  } catch (e) {}
}
function getActiveGasUrl() {
  if (sessionConfig.gasUrl) return sessionConfig.gasUrl;
  try { return localStorage.getItem(GAS_URL_STORAGE_KEY) || ""; } catch (e) { return ""; }
}
function sendRecordToGas(record) {
  const url = getActiveGasUrl();
  if (!url || !url.startsWith("http")) return;
  fetch(url, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ action: "upsert", record }) }).catch(() => {});
}
async function syncMonitorLogsFromGas(showFeedback = false) {
  const url = getActiveGasUrl();
  if (!url || !url.startsWith("http")) return;
  try {
    const res = await fetch(`${url}${url.includes("?") ? "&" : "?"}t=${Date.now()}`);
    const data = await res.json();
    if (data && data.ok && Array.isArray(data.logs)) {
      saveMonitorLogs(data.logs);
      renderMonitorDashboard();
      if (showFeedback) showToast(`🔄 구글 시트에서 최신 기록 ${data.logs.length}건을 불러왔습니다.`);
    }
  } catch (e) { if (showFeedback) showToast("⚠️ 구글 시트 연결을 확인해 주세요."); }
}
function formatNowTime() {
  const d = new Date();
  return `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}:${String(d.getSeconds()).padStart(2, "0")}`;
}
function startAttemptTracking(topicKey, lIdx, pIdx) {
  const meta = getTopicMetaByKey(topicKey);
  const stg = meta.stages[lIdx];
  if (!stg) return;
  const sId = sessionConfig.studentId || "자유학습";
  const sName = sessionConfig.studentName || "탐험대원";
  const key = `${sId}_${sName}|${sessionConfig.className}|${topicKey}|${lIdx}|${pIdx}`;
  const logs = loadMonitorLogs();
  const existing = logs.find(item => item.key === key);
  const lessonDate = new URLSearchParams(window.location.search).get("date") || sessionConfig.className || new Date().toISOString().slice(0, 10);
  activeAttemptTracker = {
    key, date: lessonDate, series: "shape", studentId: sId, studentName: sName, className: lessonDate,
    topicId: topicKey, topicTitle: meta.title, levelIdx: lIdx, levelTitle: stg.name,
    problemIdx: pIdx, problemNum: pIdx + 1,
    status: existing && existing.status === "done" ? "done" : "solving",
    attempts: existing ? existing.attempts : 0, resets: existing ? existing.resets : 0,
    hints: existing ? existing.hints : 0, elapsedSec: existing ? existing.elapsedSec : 0,
    startedAt: Date.now(), updatedAt: formatNowTime()
  };
  persistCurrentAttempt();
}
function persistCurrentAttempt() {
  if (!activeAttemptTracker) return;
  const now = Date.now();
  const deltaSec = Math.floor((now - activeAttemptTracker.startedAt) / 1000);
  if (deltaSec > 0) { activeAttemptTracker.elapsedSec += deltaSec; activeAttemptTracker.startedAt = now; }
  activeAttemptTracker.updatedAt = formatNowTime();
  if (activeAttemptTracker.status !== "done") {
    activeAttemptTracker.status = (activeAttemptTracker.attempts >= 5 || activeAttemptTracker.hints >= 2) ? "help" : "solving";
  }
  const logs = loadMonitorLogs();
  const idx = logs.findIndex(item => item.key === activeAttemptTracker.key);
  const record = { ...activeAttemptTracker };
  delete record.startedAt;
  if (idx !== -1) logs[idx] = record; else logs.unshift(record);
  saveMonitorLogs(logs);
  sendRecordToGas(record);
}
function recordTelemetryEvent(eventType) {
  if (!activeAttemptTracker) return;
  if (eventType === "attempt") activeAttemptTracker.attempts += 1;
  else if (eventType === "reset") activeAttemptTracker.resets += 1;
  else if (eventType === "hint") activeAttemptTracker.hints += 1;
  else if (eventType === "solved") { activeAttemptTracker.attempts = Math.max(1, activeAttemptTracker.attempts + 1); activeAttemptTracker.status = "done"; }
  persistCurrentAttempt();
}
function initTeacherModalSelectors() {
  const topicSel = document.getElementById("assign-topic-select");
  const filterSel = document.getElementById("mon-filter-topic");
  const gasInput = document.getElementById("assign-gas-url");
  if (topicSel && topicSel.options.length === 0) {
    topicSel.innerHTML = TOPICS_META.map(t => `<option value="${t.key}">${t.id}. ${t.title}</option>`).join("");
    topicSel.value = activeTopic;
  }
  if (filterSel && filterSel.options.length <= 1) {
    filterSel.innerHTML = `<option value="all">전체 주제</option>` + TOPICS_META.map(t => `<option value="${t.key}">${t.id}. ${t.title}</option>`).join("");
  }
  if (gasInput) { const savedUrl = getActiveGasUrl(); gasInput.value = savedUrl; updateGasBadgeUI(savedUrl); }
  onAssignTopicChange();
}
function updateGasBadgeUI(url) {
  const badge = document.getElementById("gas-status-badge");
  const syncBtn = document.getElementById("btn-sync-gas");
  const valid = url && url.startsWith("https://script.google.com/");
  if (badge) {
    badge.textContent = valid ? "🟢 시트 연동됨" : "미연결 (로컬 저장)";
    badge.className = valid ? "text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-700" : "text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-600";
  }
  if (syncBtn) { if (valid) syncBtn.classList.remove("hidden"); else syncBtn.classList.add("hidden"); }
}
function onGasUrlInput(val) {
  const trimmed = val.trim();
  sessionConfig.gasUrl = trimmed;
  try { localStorage.setItem(GAS_URL_STORAGE_KEY, trimmed); } catch (e) {}
  updateGasBadgeUI(trimmed);
  updateGeneratedStudentUrl();
}
function openTeacherModal(tabName = "assign") {
  initTeacherModalSelectors();
  document.getElementById("teacher-modal").classList.remove("hidden");
  switchTeacherTab(tabName);
}
function closeTeacherModal() {
  document.getElementById("teacher-modal").classList.add("hidden");
  if (monitorPollTimer) { clearInterval(monitorPollTimer); monitorPollTimer = null; }
}
function switchTeacherTab(tabName) {
  const btnAssign = document.getElementById("tab-btn-assign");
  const btnMonitor = document.getElementById("tab-btn-monitor");
  const panelAssign = document.getElementById("teacher-panel-assign");
  const panelMonitor = document.getElementById("teacher-panel-monitor");
  if (monitorPollTimer) { clearInterval(monitorPollTimer); monitorPollTimer = null; }
  if (tabName === "assign") {
    btnAssign.className = "px-4 py-2 rounded-t-xl font-extrabold text-sm border-t border-x transition bg-white text-[#EA580C] border-[#E5DEC9] cursor-pointer";
    btnMonitor.className = "px-4 py-2 rounded-t-xl font-extrabold text-sm border-t border-x transition bg-[#EAE0CE] text-[#6E5D4F] border-transparent hover:bg-white/60 cursor-pointer";
    panelAssign.classList.remove("hidden"); panelMonitor.classList.add("hidden"); updateGeneratedStudentUrl();
  } else {
    btnMonitor.className = "px-4 py-2 rounded-t-xl font-extrabold text-sm border-t border-x transition bg-white text-[#EA580C] border-[#E5DEC9] cursor-pointer";
    btnAssign.className = "px-4 py-2 rounded-t-xl font-extrabold text-sm border-t border-x transition bg-[#EAE0CE] text-[#6E5D4F] border-transparent hover:bg-white/60 cursor-pointer";
    panelMonitor.classList.remove("hidden"); panelAssign.classList.add("hidden"); renderMonitorDashboard();
    if (getActiveGasUrl()) { syncMonitorLogsFromGas(false); monitorPollTimer = setInterval(() => syncMonitorLogsFromGas(false), 6000); }
  }
}
function onAssignTopicChange() {
  const topicKey = document.getElementById("assign-topic-select").value;
  const meta = getTopicMetaByKey(topicKey);
  document.getElementById("assign-levels-box").innerHTML = meta.stages.map((st, idx) => `
    <label class="flex items-center gap-2 p-2 rounded-lg border border-[#E5D9C3] hover:bg-[#FFF0E5]/60 cursor-pointer select-none">
      <input type="checkbox" value="${idx}" checked onchange="updateGeneratedStudentUrl()" class="assign-level-chk w-4 h-4 accent-[#EA580C] rounded cursor-pointer" />
      <div class="text-xs"><div class="font-bold text-[#2F2A24]">${st.name}</div><div class="text-[10px] text-[#7A6B58]">${st.count}문항</div></div>
    </label>
  `).join("");
  updateGeneratedStudentUrl();
}
function toggleAllAssignLevels(checked) { document.querySelectorAll(".assign-level-chk").forEach(chk => { chk.checked = checked; }); updateGeneratedStudentUrl(); }
function getSelectedAssignConfig() {
  const className = document.getElementById("assign-class-input").value.trim() || "도형 탐험 수업";
  const topicId = document.getElementById("assign-topic-select").value;
  const levels = Array.from(document.querySelectorAll(".assign-level-chk:checked")).map(el => Number(el.value));
  return { className, topicId, levels };
}
function updateGeneratedStudentUrl() {
  const { className, topicId, levels } = getSelectedAssignConfig();
  const meta = getTopicMetaByKey(topicId);
  const curUrl = window.location.href.split("?")[0].split("#")[0];
  const baseUrl = curUrl.replace(/[^/]*$/, `topic${meta.id}.html`);
  const params = new URLSearchParams({ mode: "student", class: className, topic: topicId, levels: levels.length > 0 ? levels.join(",") : "0" });
  const gasUrl = getActiveGasUrl();
  if (gasUrl && gasUrl.startsWith("http")) params.set("gas", gasUrl);
  document.getElementById("generated-student-url").value = `${baseUrl}?${params.toString()}`;
  document.getElementById("assign-code-badge").textContent = `수업코드 #${topicId.slice(0, 3).toUpperCase()}-${levels.length > 0 ? levels.map(i => i + 1).join("") : "1"}`;
}
function copyGeneratedStudentUrl() {
  const { levels } = getSelectedAssignConfig();
  if (levels.length === 0) { showToast("⚠️ 최소 1개 이상의 단계를 선택해 주세요!"); return; }
  const textarea = document.getElementById("generated-student-url"); textarea.select(); textarea.setSelectionRange(0, 99999);
  try { document.execCommand("copy"); showToast("📋 학생 전용 잠금 링크가 복사되었습니다!"); } catch (e) {}
}
function previewStudentMode() {
  const { className, topicId, levels } = getSelectedAssignConfig();
  if (levels.length === 0) { showToast("⚠️ 미리보기할 단계를 최소 1개 선택해 주세요!"); return; }
  closeTeacherModal(); activateStudentMode({ className, topicId, allowedLevels: levels, isPreview: true });
}
function exitStudentPreview() {
  const savedGasUrl = getActiveGasUrl();
  sessionConfig = { isStudentMode: false, isPreview: false, className: "자유 탐험", assignedTopic: null, allowedLevels: null, studentId: "", studentName: "", gasUrl: savedGasUrl };
  document.getElementById("btn-exit-preview").classList.add("hidden");
  document.getElementById("btn-teacher-center").classList.remove("hidden");
  document.getElementById("student-profile-badge").classList.add("hidden");
  document.getElementById("btn-go-home").classList.remove("hidden");
  document.getElementById("student-entry-modal").classList.add("hidden");
  updateGlobalSolvedHeader(); openTopic(activeTopic); showToast("👩‍🏫 교사 관리 모드로 복귀했습니다.");
}
function activateStudentMode({ className, topicId, allowedLevels, isPreview, gasUrl }) {
  const meta = getTopicMetaByKey(topicId);
  const validLevels = Array.isArray(allowedLevels) && allowedLevels.length > 0 ? allowedLevels : [0];
  sessionConfig = { isStudentMode: true, isPreview: !!isPreview, className: className || "도형 탐험 수업", assignedTopic: meta.key, allowedLevels: validLevels, studentId: "", studentName: "", gasUrl: gasUrl || getActiveGasUrl() };
  document.getElementById("btn-teacher-center").classList.add("hidden");
  document.getElementById("btn-go-home").classList.add("hidden");
  if (isPreview) document.getElementById("btn-exit-preview").classList.remove("hidden"); else document.getElementById("btn-exit-preview").classList.add("hidden");
  const levelNames = validLevels.map(i => meta.stages[i] ? meta.stages[i].name : `${i + 1}단계`).join(", ");
  document.getElementById("entry-class-badge").textContent = sessionConfig.className;
  document.getElementById("entry-assigned-summary").textContent = `${meta.title} (${levelNames})`;
  if (isPreview) { document.getElementById("student-id-input").value = "미리보기"; document.getElementById("student-name-input").value = "테스트학생"; }
  document.getElementById("student-entry-modal").classList.remove("hidden");
  updateGlobalSolvedHeader();
}
function submitStudentEntry() {
  const sId = document.getElementById("student-id-input").value.trim();
  const sName = document.getElementById("student-name-input").value.trim();
  if (!sId || !sName) { showToast("학번과 이름을 모두 입력해 주세요!"); return; }
  sessionConfig.studentId = sId; sessionConfig.studentName = sName;
  const badge = document.getElementById("student-profile-badge"); badge.textContent = `🎒 ${sId} ${sName}`; badge.classList.remove("hidden");
  document.getElementById("student-entry-modal").classList.add("hidden");
  if (sessionConfig.assignedTopic && sessionConfig.assignedTopic !== activeTopic) {
    const meta = getTopicMetaByKey(sessionConfig.assignedTopic);
    const params = new URLSearchParams({ mode: "student", class: sessionConfig.className, topic: sessionConfig.assignedTopic, levels: sessionConfig.allowedLevels.join(","), sid: sId, sname: sName });
    if (sessionConfig.isPreview) params.set("preview", "1");
    if (sessionConfig.gasUrl) params.set("gas", sessionConfig.gasUrl);
    window.location.href = `topic${meta.id}.html?${params.toString()}`;
  } else { openTopic(activeTopic); }
}
function renderMonitorDashboard() {
  const logs = loadMonitorLogs();
  const filterTopic = document.getElementById("mon-filter-topic").value;
  const filterStatus = document.getElementById("mon-filter-status").value;
  const uniqueStudents = new Set(logs.map(l => `${l.studentId}_${l.studentName}`));
  const totalDone = logs.filter(l => l.status === "done").length;
  const totalSolving = logs.filter(l => l.status === "solving").length;
  const totalHelp = logs.filter(l => l.status === "help").length;
  const doneRate = logs.length > 0 ? Math.round((totalDone / logs.length) * 100) : 0;
  document.getElementById("mon-stat-students").textContent = `${uniqueStudents.size}명`;
  document.getElementById("mon-stat-completed").textContent = `${totalDone}건 (${doneRate}%)`;
  document.getElementById("mon-stat-inprogress").textContent = `${totalSolving}건`;
  document.getElementById("mon-stat-help").textContent = `${totalHelp}건`;
  const filtered = logs.filter(item => (filterTopic === "all" || item.topicId === filterTopic) && (filterStatus === "all" || item.status === filterStatus));
  const tbody = document.getElementById("mon-logs-tbody");
  if (filtered.length === 0) { tbody.innerHTML = `<tr><td colspan="9" class="py-8 text-center text-[#8C7B6B] font-medium">아직 기록된 학생 풀이 데이터가 없습니다.</td></tr>`; return; }
  tbody.innerHTML = filtered.map(item => {
    let statusBadge = item.status === "done" ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold">🟢 완료</span>` : item.status === "help" ? `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-rose-100 text-rose-700 font-bold animate-pulse">🔴 도움필요</span>` : `<span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold">🟡 풀이중</span>`;
    const min = Math.floor((item.elapsedSec || 0) / 60), sec = (item.elapsedSec || 0) % 60;
    return `<tr class="hover:bg-[#FAF6EE] ${item.status === "help" ? "bg-rose-50/35" : ""}"><td class="py-2.5 px-3 whitespace-nowrap">${statusBadge}</td><td class="py-2.5 px-3 font-bold text-[#2F2A24] whitespace-nowrap">${item.studentId} ${item.studentName}</td><td class="py-2.5 px-3 text-[#6E5D4F] whitespace-nowrap">${item.className}</td><td class="py-2.5 px-3 font-bold text-[#2F2A24] whitespace-nowrap">${item.topicTitle} · ${item.levelTitle} · ${item.problemNum}번</td><td class="py-2.5 px-3 text-center font-bold ${item.attempts >= 5 ? "text-rose-600" : "text-[#2F2A24]"}">${item.attempts}회</td><td class="py-2.5 px-3 text-center text-[#6E5D4F]">${item.resets}회</td><td class="py-2.5 px-3 text-center font-bold ${item.hints >= 2 ? "text-amber-700" : "text-[#6E5D4F]"}">${item.hints}회</td><td class="py-2.5 px-3 text-center text-[#6E5D4F] whitespace-nowrap">${min > 0 ? `${min}분 ${sec}초` : `${sec}초`}</td><td class="py-2.5 px-3 text-[#8C7B6B] whitespace-nowrap">${item.updatedAt || "-"}</td></tr>`;
  }).join("");
}
function generateSampleMonitorLogs() {
  const samples = [
    { key: "2반 1번_강서준|도형 탐험 수업|brick|0|0", studentId: "2반 1번", studentName: "강서준", className: "도형 탐험 수업", topicId: "brick", topicTitle: "창의력 블릭", levelIdx: 0, levelTitle: "1단계", problemIdx: 0, problemNum: 1, status: "done", attempts: 3, resets: 0, hints: 0, elapsedSec: 42, updatedAt: formatNowTime() },
    { key: "2반 4번_김지아|도형 탐험 수업|geoboard|0|2", studentId: "2반 4번", studentName: "김지아", className: "도형 탐험 수업", topicId: "geoboard", topicTitle: "기하판", levelIdx: 0, levelTitle: "1단계", problemIdx: 2, problemNum: 3, status: "help", attempts: 6, resets: 2, hints: 2, elapsedSec: 118, updatedAt: formatNowTime() }
  ];
  const existing = loadMonitorLogs();
  const map = new Map(existing.map(item => [item.key, item]));
  samples.forEach(s => map.set(s.key, s));
  saveMonitorLogs(Array.from(map.values()));
  renderMonitorDashboard();
  showToast("🧪 샘플 학생 해결 과정 데이터가 추가되었습니다.");
}
function exportMonitorLogsCsv() {
  const logs = loadMonitorLogs();
  if (logs.length === 0) { showToast("다운로드할 풀이 기록이 없습니다."); return; }
  const header = ["상태", "학번", "이름", "수업명", "주제", "단계", "문항번호", "시도횟수", "다시하기횟수", "힌트사용횟수", "소요시간(초)", "최근활동시각"];
  const statusMap = { done: "완료", solving: "풀이중", help: "도움필요" };
  const rows = logs.map(l => [statusMap[l.status] || l.status, `"${l.studentId}"`, `"${l.studentName}"`, `"${l.className}"`, `"${l.topicTitle}"`, `"${l.levelTitle}"`, l.problemNum, l.attempts, l.resets, l.hints, l.elapsedSec, `"${l.updatedAt}"`].join(","));
  const blob = new Blob(["\uFEFF" + [header.join(","), ...rows].join("\n")], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a"); link.href = url; link.download = `도형탐험대_해결과정_${new Date().toISOString().slice(0, 10)}.csv`;
  document.body.appendChild(link); link.click(); document.body.removeChild(link); URL.revokeObjectURL(url);
}
function clearMonitorLogs() { saveMonitorLogs([]); renderMonitorDashboard(); showToast("🗑️ 모니터링 기록이 초기화되었습니다."); }

setInterval(() => { if (activeAttemptTracker && activeAttemptTracker.status !== "done") persistCurrentAttempt(); }, 5000);

window.addEventListener("DOMContentLoaded", () => {
  injectCommonWorkspaceLayout();
  loadProgressFromStorage();
  initTeacherModalSelectors();
  const params = new URLSearchParams(window.location.search);
  if (params.get("mode") === "student") {
    const className = params.get("class") || "도형 탐험 수업";
    const gasParam = params.get("gas") || "";
    const levelsRaw = params.get("levels");
    const allowedLevels = levelsRaw ? levelsRaw.split(",").map(v => Number(v)).filter(n => !isNaN(n) && n >= 0) : [0];
    const isPreview = params.get("preview") === "1";
    const sid = params.get("sid") || "", sname = params.get("sname") || "";
    if (sid && sname) {
      sessionConfig = { isStudentMode: true, isPreview, className, assignedTopic: activeTopic, allowedLevels, studentId: sid, studentName: sname, gasUrl: gasParam || getActiveGasUrl() };
      document.getElementById("btn-teacher-center").classList.add("hidden");
      document.getElementById("btn-go-home").classList.add("hidden");
      if (isPreview) document.getElementById("btn-exit-preview").classList.remove("hidden");
      const badge = document.getElementById("student-profile-badge"); badge.textContent = `🎒 ${sid} ${sname}`; badge.classList.remove("hidden");
      updateGlobalSolvedHeader(); openTopic(activeTopic);
    } else { activateStudentMode({ className, topicId: activeTopic, allowedLevels, isPreview, gasUrl: gasParam }); }
  } else { updateGlobalSolvedHeader(); openTopic(activeTopic); }
});
