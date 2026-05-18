import { useState, useEffect } from 'react'
import './App.css'

// 주제별 명언 데이터 (대폭 확장)
const quotesByCategory = {
  success: [
    { text: "성공은 최종적인 것이 아니며, 실패는 치명적인 것이 아니다. 중요한 것은 계속할 용기다.", author: "윈스턴 처칠" },
    { text: "성공의 비결은 시작하는 것이다.", author: "마크 트웨인" },
    { text: "위대한 일을 하는 유일한 방법은 당신이 하는 일을 사랑하는 것이다.", author: "스티브 잡스" },
    { text: "실패는 성공의 어머니다.", author: "토마스 에디슨" },
    { text: "시작이 반이다.", author: "한국 속담" },
    { text: "성공은 준비와 기회가 만나는 곳에서 일어난다.", author: "바비 언서" },
    { text: "성공한 사람이 되려고 노력하기보다 가치 있는 사람이 되려고 노력하라.", author: "알버트 아인슈타인" },
    { text: "성공의 열쇠는 실패를 두려워하지 않는 것이다.", author: "마이클 조던" },
    { text: "성공은 매일 반복되는 작은 노력의 합이다.", author: "로버트 콜리어" },
    { text: "성공하려면 먼저 실패를 받아들여야 한다.", author: "잭 웰치" },
    { text: "성공의 비밀은 목표를 향한 끊임없는 열정이다.", author: "월터 크라이슬러" },
    { text: "성공은 행운이 아니라 노력의 결과다.", author: "콜린 파월" },
    { text: "성공하는 사람은 실패에서 배우고 다시 시도한다.", author: "데일 카네기" },
    { text: "성공은 준비된 자에게 찾아온다.", author: "루이 파스퇴르" },
    { text: "성공의 가장 큰 적은 두려움이다.", author: "데이비드 비스콧" }
  ],
  motivation: [
    { text: "당신이 할 수 있다고 믿든 할 수 없다고 믿든, 당신이 옳다.", author: "헨리 포드" },
    { text: "불가능이란 소심한 자들의 사전에나 있는 단어다.", author: "나폴레옹 보나파르트" },
    { text: "오늘 할 수 있는 일을 내일로 미루지 마라.", author: "벤자민 프랭클린" },
    { text: "꿈을 이루는 비결은 4개의 C로 이루어진다. 호기심, 자신감, 용기, 그리고 끈기.", author: "월트 디즈니" },
    { text: "노력은 배신하지 않는다. 단지 시간이 걸릴 뿐이다.", author: "무라카미 하루키" },
    { text: "당신의 한계는 당신의 상상력뿐이다.", author: "익명" },
    { text: "위대한 일은 편안한 곳에서 일어나지 않는다.", author: "익명" },
    { text: "어제의 당신보다 나은 사람이 되라.", author: "익명" },
    { text: "포기하지 않으면 실패하지 않는다.", author: "잭 캔필드" },
    { text: "작은 진보도 여전히 진보다.", author: "익명" },
    { text: "당신이 생각하는 것보다 당신은 더 강하다.", author: "익명" },
    { text: "어려움은 기회로 가는 문이다.", author: "익명" },
    { text: "당신의 유일한 한계는 당신 자신이다.", author: "익명" },
    { text: "행동하지 않으면 아무것도 변하지 않는다.", author: "익명" },
    { text: "지금 시작하라. 완벽할 필요는 없다.", author: "익명" }
  ],
  life: [
    { text: "당신의 시간은 제한되어 있다. 그러니 다른 사람의 인생을 사느라 낭비하지 마라.", author: "스티브 잡스" },
    { text: "행복은 습관이다. 그것을 몸에 지니라.", author: "허버드" },
    { text: "인생은 자전거를 타는 것과 같다. 균형을 유지하려면 계속 움직여야 한다.", author: "알버트 아인슈타인" },
    { text: "인생에서 가장 큰 영광은 넘어지지 않는 것이 아니라, 넘어질 때마다 일어서는 것이다.", author: "넬슨 만델라" },
    { text: "삶이 있는 한 희망은 있다.", author: "키케로" },
    { text: "인생은 10%는 당신에게 일어나는 일이고, 90%는 당신이 그것에 어떻게 반응하는가이다.", author: "찰스 스윈돌" },
    { text: "인생의 목적은 행복이다.", author: "달라이 라마" },
    { text: "인생은 짧다. 미소 지을 이유를 찾아라.", author: "익명" },
    { text: "인생에서 가장 중요한 것은 사랑하고 사랑받는 것이다.", author: "익명" },
    { text: "인생은 여행이지 목적지가 아니다.", author: "랄프 왈도 에머슨" },
    { text: "매일을 마지막 날처럼 살아라.", author: "익명" },
    { text: "인생은 당신이 만드는 것이다.", author: "익명" },
    { text: "과거에서 배우고, 현재를 살고, 미래를 꿈꿔라.", author: "익명" },
    { text: "인생의 질은 당신의 태도에 달려있다.", author: "익명" },
    { text: "인생은 선택의 연속이다.", author: "익명" }
  ],
  wisdom: [
    { text: "미래를 예측하는 가장 좋은 방법은 미래를 창조하는 것이다.", author: "피터 드러커" },
    { text: "당신이 원하는 것을 얻는 가장 좋은 방법은 그것을 받을 자격이 있는 사람이 되는 것이다.", author: "찰리 멍거" },
    { text: "배움에는 끝이 없다.", author: "공자" },
    { text: "아는 것이 힘이다.", author: "프랜시스 베이컨" },
    { text: "경험은 최고의 스승이다.", author: "율리우스 카이사르" },
    { text: "지혜는 경험의 딸이다.", author: "레오나르도 다 빈치" },
    { text: "배우기를 멈추는 순간 가르치기를 멈춰야 한다.", author: "로저 베이컨" },
    { text: "현명한 사람은 기회를 만들어낸다.", author: "프랜시스 베이컨" },
    { text: "지식은 힘이지만 지혜는 자유다.", author: "익명" },
    { text: "실수에서 배우지 못하면 그것은 어리석음이다.", author: "익명" },
    { text: "질문하는 것을 두려워하지 마라.", author: "익명" },
    { text: "지혜로운 사람은 듣고, 어리석은 사람은 말한다.", author: "익명" },
    { text: "경험은 당신이 원하지 않을 때 얻는 것이다.", author: "익명" },
    { text: "지혜는 나이가 아니라 경험에서 온다.", author: "익명" },
    { text: "배움은 평생의 여정이다.", author: "익명" }
  ]
};

const categoryNames = {
  success: '성공',
  motivation: '동기부여',
  life: '인생',
  wisdom: '지혜'
};

function App() {
  const [currentQuote, setCurrentQuote] = useState(null);
  const [fadeIn, setFadeIn] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('success');
  const [usedQuotes, setUsedQuotes] = useState(new Set());
  const [favorites, setFavorites] = useState([]);
  const [showFavorites, setShowFavorites] = useState(false);

  // 로컬 스토리지에서 즐겨찾기 불러오기
  useEffect(() => {
    const savedFavorites = localStorage.getItem('favoriteQuotes');
    if (savedFavorites) {
      setFavorites(JSON.parse(savedFavorites));
    }
  }, []);

  // 즐겨찾기 저장
  const saveFavorites = (newFavorites) => {
    localStorage.setItem('favoriteQuotes', JSON.stringify(newFavorites));
    setFavorites(newFavorites);
  };

  // 사용하지 않은 랜덤 명언을 가져오는 함수
  const getRandomQuote = (category) => {
    const categoryQuotes = quotesByCategory[category];
    const availableQuotes = categoryQuotes.filter((_, index) => 
      !usedQuotes.has(`${category}-${index}`)
    );

    // 모든 명언을 다 봤으면 초기화
    if (availableQuotes.length === 0) {
      setUsedQuotes(new Set());
      const randomIndex = Math.floor(Math.random() * categoryQuotes.length);
      setUsedQuotes(new Set([`${category}-${randomIndex}`]));
      return categoryQuotes[randomIndex];
    }

    const randomIndex = Math.floor(Math.random() * availableQuotes.length);
    const selectedQuote = availableQuotes[randomIndex];
    const originalIndex = categoryQuotes.indexOf(selectedQuote);
    
    setUsedQuotes(prev => new Set([...prev, `${category}-${originalIndex}`]));
    return selectedQuote;
  };

  // 새로운 명언을 보여주는 함수 (애니메이션 효과 포함)
  const showNewQuote = () => {
    setFadeIn(false);
    setTimeout(() => {
      setCurrentQuote(getRandomQuote(selectedCategory));
      setFadeIn(true);
    }, 300);
  };

  // 카테고리 변경 함수
  const handleCategoryChange = (category) => {
    if (category !== selectedCategory) {
      setSelectedCategory(category);
      setUsedQuotes(new Set()); // 카테고리 변경 시 사용한 명언 초기화
      setFadeIn(false);
      setTimeout(() => {
        setCurrentQuote(getRandomQuote(category));
        setFadeIn(true);
      }, 300);
    }
  };

  // 즐겨찾기 추가/제거
  const toggleFavorite = () => {
    if (!currentQuote) return;

    const isFavorite = favorites.some(
      fav => fav.text === currentQuote.text && fav.author === currentQuote.author
    );

    if (isFavorite) {
      const newFavorites = favorites.filter(
        fav => !(fav.text === currentQuote.text && fav.author === currentQuote.author)
      );
      saveFavorites(newFavorites);
    } else {
      saveFavorites([...favorites, { ...currentQuote, category: selectedCategory }]);
    }
  };

  // 현재 명언이 즐겨찾기에 있는지 확인
  const isFavorited = currentQuote && favorites.some(
    fav => fav.text === currentQuote.text && fav.author === currentQuote.author
  );

  // 즐겨찾기 삭제
  const removeFavorite = (quote) => {
    const newFavorites = favorites.filter(
      fav => !(fav.text === quote.text && fav.author === quote.author)
    );
    saveFavorites(newFavorites);
  };

  // 컴포넌트가 처음 마운트될 때 명언 표시
  useEffect(() => {
    setCurrentQuote(getRandomQuote(selectedCategory));
  }, []);

  return (
    <div className="app">
      <div className="quote-container">
        <div className="header-controls">
          <div className="category-buttons">
            {Object.entries(categoryNames).map(([key, name]) => (
              <button
                key={key}
                className={`category-btn ${selectedCategory === key ? 'active' : ''}`}
                onClick={() => handleCategoryChange(key)}
                disabled={showFavorites}
              >
                {name}
              </button>
            ))}
          </div>
          
          <button 
            className={`favorites-toggle-btn ${showFavorites ? 'active' : ''}`}
            onClick={() => setShowFavorites(!showFavorites)}
          >
            ⭐ 즐겨찾기 {favorites.length > 0 && `(${favorites.length})`}
          </button>
        </div>

        {!showFavorites ? (
          <>
            <div className={`quote-card ${fadeIn ? 'fade-in' : 'fade-out'}`}>
              {currentQuote && (
                <>
                  <div className="quote-icon">"</div>
                  <p className="quote-text">{currentQuote.text}</p>
                  <p className="quote-author">- {currentQuote.author}</p>
                  <div className="quote-progress">
                    {usedQuotes.size} / {quotesByCategory[selectedCategory].length}
                  </div>
                  <button 
                    className={`favorite-btn ${isFavorited ? 'favorited' : ''}`}
                    onClick={toggleFavorite}
                    title={isFavorited ? "즐겨찾기 해제" : "즐겨찾기 추가"}
                  >
                    {isFavorited ? '⭐' : '☆'}
                  </button>
                </>
              )}
            </div>
            
            <button className="new-quote-btn" onClick={showNewQuote}>
              새로운 명언 보기
            </button>
          </>
        ) : (
          <div className="favorites-list">
            <h2 className="favorites-title">내가 저장한 명언들</h2>
            {favorites.length === 0 ? (
              <p className="no-favorites">아직 저장한 명언이 없습니다.</p>
            ) : (
              <div className="favorites-grid">
                {favorites.map((quote, index) => (
                  <div key={index} className="favorite-card">
                    <div className="favorite-category-badge">
                      {categoryNames[quote.category]}
                    </div>
                    <p className="favorite-text">{quote.text}</p>
                    <p className="favorite-author">- {quote.author}</p>
                    <button 
                      className="remove-favorite-btn"
                      onClick={() => removeFavorite(quote)}
                      title="삭제"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
