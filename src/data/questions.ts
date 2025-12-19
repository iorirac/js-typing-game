import type { Question } from '../types';

export const questions: Question[] = [
  // 1. Variables & Types
  {
    id: 'var-1',
    category: 'Variables',
    difficulty: 'Easy',
    code: "const greeting = 'Hello world';",
    title: '定数の宣言',
    explanation: '変化しない値は const で宣言します。文字列はクォートで囲みます。',
    points: ['constは再代入不可', '文字列リテラル'],
    commonMistakes: ['varを使ってしまう', 'セミコロン忘れ']
  },
  {
    id: 'var-2',
    category: 'Variables',
    difficulty: 'Easy',
    code: "let count = 0;\ncount += 1;",
    title: '変数の再代入',
    explanation: '値が変わる変数は let で宣言します。+= 演算子で加算できます。',
    points: ['letは再代入可能', '複合代入演算子'],
    commonMistakes: ['constに再代入する']
  },
  {
    id: 'var-3',
    category: 'Variables',
    difficulty: 'Normal',
    code: "const name = 'Alice';\nconsole.log(`Hello, ${name}!`);",
    title: 'テンプレート文字列',
    explanation: 'バッククォート(``)を使うと、${}で変数を埋め込めます。',
    points: ['テンプレートリテラル', '変数展開'],
    commonMistakes: ['シングルクォートを使ってしまう', '${}の記述ミス']
  },
  {
    id: 'var-4',
    category: 'Variables',
    difficulty: 'Normal',
    code: "const isActive = true;\nconst price = 1000.5;",
    title: '基本的なデータ型',
    explanation: 'JavaScriptの基本的なプリミティブ型には boolean / number / string などがあります。',
    points: ['Boolean型', 'Number型(浮動小数点)'],
    commonMistakes: ['True/False (大文字)と書く']
  },

  // 2. Conditions
  {
    id: 'cond-1',
    category: 'Conditions',
    difficulty: 'Easy',
    code: "function judge(score) {\n  if (score >= 80) {\n    return 'Pass';\n  }\n  return 'Fail';\n}",
    title: '基本のif文（関数内）',
    explanation: 'ifの条件が真ならブロックが実行されます。条件に当てはまらない場合のreturnも用意します。',
    points: ['比較演算子 >=', '条件分岐の基本'],
    commonMistakes: ['()を忘れる', 'returnの位置ミス']
  },
  {
    id: 'cond-2',
    category: 'Conditions',
    difficulty: 'Normal',
    code: "const status = isActive ? 'Active' : 'Inactive';",
    title: '三項演算子',
    explanation: '条件 ? 真の場合 : 偽の場合 の形式で、代入と分岐を短く書けます。',
    points: ['条件式', '簡潔な代入'],
    commonMistakes: [': と ? の順序間違い']
  },
  {
    id: 'cond-3',
    category: 'Conditions',
    difficulty: 'Normal',
    code: "if (!user || !user.id) {\n  throw new Error('Invalid user');\n}",
    title: 'ガード節と論理演算子',
    explanation: '! (NOT) や || (OR) を使って、無効な状態を早期に弾くパターンです。',
    points: ['論理否定', '短絡評価'],
    commonMistakes: ['& と | の混同']
  },
  {
    id: 'cond-4',
    category: 'Conditions',
    difficulty: 'Hard',
    code: "const type = input ?? 'default';",
    title: 'Null合体演算子',
    explanation: '?? は左辺が null または undefined の場合のみ右辺を返します。',
    points: ['Nullish Coalescing', '0や空文字は保持される'],
    commonMistakes: ['|| との違いを誤解する']
  },

  // 3. Loops
  {
    id: 'loop-1',
    category: 'Loops',
    difficulty: 'Easy',
    code: "for (let i = 0; i < 5; i++) {\n  console.log(i);\n}",
    title: '標準的なforループ',
    explanation: '回数が決まっている繰り返しの基本形です。',
    points: ['初期化・条件・更新', 'ブロックスコープ'],
    commonMistakes: ['範囲外アクセス', '無限ループ']
  },
  {
    id: 'loop-2',
    category: 'Loops',
    difficulty: 'Normal',
    code: "for (const item of items) {\n  process(item);\n}",
    title: 'for-of ループ',
    explanation: '配列などの反復可能オブジェクトの要素を順番に取り出します。',
    points: ['イテレータ', '簡潔な記述'],
    commonMistakes: ['for-in との混同']
  },
  {
    id: 'loop-3',
    category: 'Loops',
    difficulty: 'Normal',
    code: "while (queue.length > 0) {\n  const next = queue.shift();\n  console.log(next);\n}",
    title: 'whileループ',
    explanation: '条件が真である限り繰り返します。条件が変化しないと無限ループになります。',
    points: ['条件判定', '配列操作(shift)'],
    commonMistakes: ['条件更新忘れ(無限ループ)', '波括弧の閉じ忘れ']
  },

  // 4. Arrays
  {
    id: 'arr-1',
    category: 'Arrays',
    difficulty: 'Easy',
    code: "const numbers = [1, 2, 3, 4, 5];\nconst first = numbers[0];",
    title: '配列の作成とアクセス',
    explanation: '[]で配列を作成し、インデックスで要素にアクセスします。',
    points: ['0始まりのインデックス', 'リテラル記法'],
    commonMistakes: ['1始まりと勘違い']
  },
  {
    id: 'arr-2',
    category: 'Arrays',
    difficulty: 'Normal',
    code: "const values = [1, 2, 3];\nconst doubled = values.map(n => n * 2);",
    title: '配列のmap',
    explanation: '各要素に関数を適用し、新しい配列を返します（元配列は基本変えない）。',
    points: ['高階関数', '不変性(Immutable)'],
    commonMistakes: ['return忘れ(波括弧を使う場合)', '変数名のミス(doubled)']
  },
  {
    id: 'arr-3',
    category: 'Arrays',
    difficulty: 'Normal',
    code: "const list = [1, 2, 3, 4];\nconst evens = list.filter(n => n % 2 === 0);",
    title: '配列のfilter',
    explanation: '条件に合う要素だけを抽出して新しい配列を返します。',
    points: ['条件判定', '要素の抽出'],
    commonMistakes: ['元の配列が変更されると誤解']
  },
  {
    id: 'arr-4',
    category: 'Arrays',
    difficulty: 'Hard',
    code: "const arr = [1, 2, 3];\nconst sum = arr.reduce((acc, cur) => acc + cur, 0);",
    title: '配列のreduce',
    explanation: '配列を単一の値に畳み込みます。合計値の計算などで強力です。',
    points: ['アキュムレータ', '初期値'],
    commonMistakes: ['初期値忘れ', 'acc/curの役割が不明']
  },

  // 5. Objects
  {
    id: 'obj-1',
    category: 'Objects',
    difficulty: 'Easy',
    code: "const user = {\n  name: 'Taro',\n  age: 20\n};",
    title: 'オブジェクトリテラル',
    explanation: 'キーと値のペアでデータを構造化します。',
    points: ['波括弧', 'プロパティ'],
    commonMistakes: ['= と : の混同']
  },
  {
    id: 'obj-2',
    category: 'Objects',
    difficulty: 'Normal',
    code: "const { name, age } = user;",
    title: 'オブジェクトの分割代入',
    explanation: 'オブジェクトのプロパティを同名の変数として抽出します。',
    points: ['Destructuring', '簡潔な変数宣言'],
    commonMistakes: ['プロパティ名不一致']
  },
  {
    id: 'obj-3',
    category: 'Objects',
    difficulty: 'Normal',
    code: "const updated = { ...user, active: true };",
    title: 'スプレッド構文(オブジェクト)',
    explanation: '既存オブジェクトを展開して、新しいプロパティ追加・上書きができます。',
    points: ['Shallow Copy', '不変的な更新'],
    commonMistakes: ['...の書き忘れ']
  },
  {
    id: 'obj-4',
    category: 'Objects',
    difficulty: 'Hard',
    code: "const street = user?.address?.street;",
    title: 'オプショナルチェーン',
    explanation: '途中がnull/undefinedでもエラーにせずundefinedを返します。',
    points: ['安全なアクセス', 'ネストされたデータ'],
    commonMistakes: ['.? と書いてしまう']
  },

  // 6. Functions
  {
    id: 'func-1',
    category: 'Functions',
    difficulty: 'Easy',
    code: "function add(a, b) {\n  return a + b;\n}",
    title: '関数宣言',
    explanation: '基本的な関数の定義方法です。',
    points: ['引数と戻り値', 'functionキーワード'],
    commonMistakes: ['return忘れ']
  },
  {
    id: 'func-2',
    category: 'Functions',
    difficulty: 'Easy',
    code: "const greet = (name) => `Hi, ${name}`;",
    title: 'アロー関数',
    explanation: '短く関数を書けます。式1つならreturnと{}を省略できます。',
    points: ['Arrow Function', '暗黙のreturn'],
    commonMistakes: ['=> の書き方ミス']
  },
  {
    id: 'func-3',
    category: 'Functions',
    difficulty: 'Normal',
    code: "const log = (msg = 'Loading...') => console.log(msg);",
    title: 'デフォルト引数',
    explanation: '引数が渡されない(undefined)場合に初期値を使えます。',
    points: ['初期値設定', 'undefined時のみ適用'],
    commonMistakes: ['nullでも適用されると誤解']
  },
  {
    id: 'func-4',
    category: 'Functions',
    difficulty: 'Hard',
    code: "const save = () => console.log('saved');\nbutton.addEventListener('click', save);",
    title: 'コールバック関数',
    explanation: '関数を「実行せずに」渡して、イベント発生時に呼び出してもらいます。',
    points: ['関数参照を渡す', 'イベントハンドリング'],
    commonMistakes: ['save() と書いて即実行してしまう']
  },

  // 7. Async
  {
    id: 'async-1',
    category: 'Async',
    difficulty: 'Normal',
    code: "async function loadUser() {\n  const res = await fetch('/api/user');\n  return await res.json();\n}",
    title: 'async/await（基本）',
    explanation: 'awaitはasync関数内で使えます。Promiseの完了を待って結果を受け取ります。',
    points: ['async関数', 'awaitで待つ'],
    commonMistakes: ['async関数外でawaitを使う', 'res.json()のawait忘れ']
  },
  {
    id: 'async-2',
    category: 'Async',
    difficulty: 'Normal',
    code: "try {\n  await save();\n} catch (e) {\n  console.error(e);\n}",
    title: 'async/awaitのエラーハンドリング',
    explanation: '同期コードと同様にtry/catchでエラーを捕捉できます。',
    points: ['例外処理', '安全な実行'],
    commonMistakes: ['catchブロック忘れ']
  },
  {
    id: 'async-3',
    category: 'Async',
    difficulty: 'Hard',
    code: "const [user, posts] = await Promise.all([getUser(), getPosts()]);",
    title: 'Promise.all',
    explanation: '複数の非同期処理を並行して実行し、全て完了するのを待ちます。',
    points: ['並行実行', '配列での分割代入'],
    commonMistakes: ['await忘れ', 'どれか失敗すると全体が失敗する点を見落とす']
  },

  // 8. DOM
  {
    id: 'dom-1',
    category: 'DOM',
    difficulty: 'Normal',
    code: "const btn = document.querySelector('#submit-btn');",
    title: '要素の取得',
    explanation: 'CSSセレクタを使ってDOM要素を取得します。',
    points: ['querySelector', 'IDセレクタ'],
    commonMistakes: ['#忘れ', 'nullチェックを忘れる']
  },
  {
    id: 'dom-2',
    category: 'DOM',
    difficulty: 'Normal',
    code: "const el = document.querySelector('#box');\nel?.classList.add('hidden');",
    title: 'クラス操作',
    explanation: 'classListでクラスの追加・削除・切替ができます。要素がない可能性に備えます。',
    points: ['classList API', 'Optional chainingで安全に呼ぶ'],
    commonMistakes: ['classNameとの混同', 'nullの可能性を無視']
  },
  {
    id: 'dom-3',
    category: 'DOM',
    difficulty: 'Normal',
    code: "const input = document.querySelector('#name');\nif (input instanceof HTMLInputElement) {\n  input.value = '';\n  input.focus();\n}",
    title: 'フォーム操作',
    explanation: '入力値の操作やフォーカス制御を行います。型（要素種類）も意識します。',
    points: ['valueプロパティ', 'instanceofで型チェック'],
    commonMistakes: ['innerHTMLとの混同', 'HTMLElementにvalueが無いことを見落とす']
  },
  {
    id: 'dom-4',
    category: 'DOM',
    difficulty: 'Hard',
    code: "document.querySelector('#btn')?.addEventListener('click', (e) => {\n  const target = e.currentTarget;\n  console.log(target);\n});",
    title: 'イベントとcurrentTarget',
    explanation: 'イベントの発火元（currentTarget）を使うと、どの要素のイベントか安全に参照できます。',
    points: ['addEventListener', 'currentTargetの意味'],
    commonMistakes: ['targetとcurrentTargetの混同', 'nullチェック忘れ']
  }
];