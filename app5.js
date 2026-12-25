"use strict";

const express = require("express");
const app = express();

app.set('view engine', 'ejs');
app.use("/public", express.static(__dirname + "/public"));
app.use(express.urlencoded({ extended: true }));


let station = [
  { id:1, code:"JE01", name:"東京駅"},
  { id:2, code:"JE07", name:"舞浜駅"},
  { id:3, code:"JE12", name:"新習志野駅"},
  { id:4, code:"JE13", name:"幕張豊砂駅"},
  { id:5, code:"JE14", name:"海浜幕張駅"},
  { id:6, code:"JE05", name:"新浦安駅"},
];

let station2 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線,etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let station3 = [
  { id:1, code:"JE01", name:"東京駅", change:"総武本線，中央線,etc", passengers:403831, distance:0 },
  { id:2, code:"JE02", name:"八丁堀駅", change:"日比谷線", passengers:31071, distance:1.2 },
  { id:3, code:"JE05", name:"新木場駅", change:"有楽町線，りんかい線", passengers:67206, distance:7.4 },
  { id:4, code:"JE07", name:"舞浜駅", change:"舞浜リゾートライン", passengers:76156,distance:12.7 },
  { id:5, code:"JE12", name:"新習志野駅", change:"", passengers:11655, distance:28.3 },
  { id:6, code:"JE17", name:"千葉みなと駅", change:"千葉都市モノレール", passengers:16602, distance:39.0 },
  { id:7, code:"JE18", name:"蘇我駅", change:"内房線，外房線", passengers:31328, distance:43.0 },
];

let members = [
  { id:1, name:"CHAEWON",realname:"キム・チェウォン", birthday:"2000-08-01", nationality:"韓国", height: 164 },
  { id:2, name:"SAKURA", realname:"宮脇咲良", birthday:"1998-03-19", nationality:"日本", height: 163 },
  { id:3, name:"YUNJIN",realname:"ホ・ユンジン", birthday:"2001-10-08", nationality:"アメリカ", height: 172 },
  { id:4, name:"KAZUHA",realname:"中村一葉",birthday:"2003-08-09", nationality:"日本", height: 174 },
  { id:5, name:"EUNCHAE",realname:"ホン・ウンチェ", birthday:"2006-11-10", nationality:"韓国", height: 170 },
]

let players = [
  { id:1, name:"柳田悠岐", number:9, position:"外野手", hand:"右投左打", birthday:"1988-10-09", stat:"打率 .302" },
  { id:2, name:"正木智也", number:31, position:"外野手", hand:"右投右打", birthday:"1999-11-05", stat:"打率 .274" },
  { id:3, name:"周東佑京", number:23, position:"外野手", hand:"右投左打", birthday:"1996-02-10", stat:"打率 .275" },
  { id:4, name:"近藤健介", number:3, position:"外野手", hand:"右投左打", birthday:"1993-08-09", stat:"打率 .309" },
  { id:5, name:"栗原陵矢", number:24, position:"内野手", hand:"右投左打", birthday:"1996-07-04", stat:"打率 .271" },
  { id:6, name:"山本祐大", number:39, position:"捕手", hand:"右投右打", birthday:"1998-09-11", stat:"打率 .267" },
  { id:7, name:"山川穂高", number:5, position:"内野手", hand:"右投右打", birthday:"1991-11-23", stat:"打率 .178" },
  { id:8, name:"牧原大成", number:8, position:"内野手", hand:"右投左打", birthday:"1992-10-15", stat:"打率 .300" },
  { id:9, name:"庄子雄大", number:25, position:"内野手", hand:"右投左打", birthday:"2002-10-02", stat:"打率 .244" },
  { id:10, name:"モイネロ", number:35, position:"投手", hand:"左投左打",birthday:"1995-12-08",stat:"防御率 0.76" },
]

let artists = [
  { id:1, rank:1, name:"LE SSERAFIM", genre:"K-POP",playtime:8213,song:"Perfect Night" },
  { id:2, rank:2, name:"Hearts2Hearts", genre:"K-POP", playtime:4712, song:"STYLE" },
  { id:3, rank:3, name:"King Gnu", genre:"J-ROCK", playtime:2791, song:"AIZO" },
  { id:4, rank:4, name:"星野源", genre:"J-POP", playtime:1766, song:"Week End" },
  { id:5, rank:5, name:"back number", genre:"J-POP", playtime:1670, song:"チェックのワンピース" },
  { id:6, rank:6, name:"藤井 風", genre:"J-POP", playtime:1110, song:"damn" },
  { id:7, rank:7, name:"NewJeans", genre:"K-POP", playtime:1063, song:"New Jeans" },
  { id:8, rank:8, name:"ILLIT", genre:"K-POP", playtime:844, song:"It's me" },
  { id:9, rank:9, name:"RADWIMPS", genre:"J-ROCK", playtime:623, song:"そっけない"},
  { id:10,rank:10,name:"=LOVE", genre:"J-POP", playtime:605, song:"とくベチュ,して"},

]

app.get("/members", (req, res) => {
  res.render('members', { data: members });
});

app.get("/members/create", (req, res) => {
  res.redirect('/public/members_new.html');
});

app.get("/members/:number", (req, res) => {
  const number = req.params.number;
  const detail = members[number];
  res.render('members_detail', { id: number, data: detail });
});

app.post("/members", (req, res) => {
  const id = members.length + 1;
  const name = req.body.name;
  const realname = req.body.realname;
  const birthday = req.body.birthday;
  const nationality = req.body.nationality;
  const height = Number(req.body.height);
  members.push({id: id,name: name,realname: realname,birthday: birthday,nationality: nationality,height: height });
  console.log(members);
  res.redirect('/members');
});

app.get("/members/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = members[number];
  res.render('members_edit', { id: number, data: detail });
});

app.post("/members/update/:number", (req, res) => {
  members[req.params.number].name = req.body.name;
  members[req.params.number].realname = req.body.realname;
  members[req.params.number].birthday = req.body.birthday;
  members[req.params.number].nationality = req.body.nationality;
  members[req.params.number].height = Number(req.body.height);
  console.log( members );
  res.redirect('/members' );
});

app.get("/members/delete/:number", (req, res) => {
  members.splice(req.params.number, 1);
  res.redirect('/members');
});

app.get("/members/:number", (req, res) => {
  const number = req.params.number;
  const detail = members[number];
  res.render('members_detail', { data: detail });
});

app.get("/hawks", (req, res) => {
  res.render('hawks', { data: players });
  });

app.get("/hawks/create", (req, res) => {
  res.redirect('/public/hawks_new.html');
});

app.get("/hawks/:number", (req, res) => {
  const number = req.params.number;
  const detail = players[number];
  res.render('hawks_detail', { id: number, data: detail });
});

app.post("/hawks", (req, res) => {
  const id = players.length + 1;
  const name = req.body.name;
  const number = Number(req.body.number);
  const position = req.body.position;
  const hand = req.body.hand;
  const birthday = req.body.birthday;
  const stat = req.body.stat;
  players.push({id: id,name: name,number: number,position: position, hand: hand, birthday: birthday, stat: stat});
  console.log(players);
  res.redirect('/hawks');
});

app.get("/hawks/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = players[number];
  res.render('hawks_edit', { id: number, data: detail });
});

app.post("/hawks/update/:number", (req, res) => {
  players[req.params.number].name = req.body.name;
  players[req.params.number].number = Number(req.body.number);
  players[req.params.number].position = req.body.position;
  players[req.params.number].hand = req.body.hand;
  players[req.params.number].birthday = req.body.birthday;
  players[req.params.number].stat = req.body.stat;
  console.log( players );
  res.redirect('/hawks' );
});

app.get("/hawks/delete/:number", (req, res) => {
  players.splice(req.params.number, 1);
  res.redirect('/hawks');
});

app.get("/hawks/delete/:number", (req, res) => {
  players.splice(req.params.number, 1);
  res.redirect('/hawks');
});

app.get("/artists", (req, res) => {
  res.render('artists', { data: artists });
});

app.get("/artists/create", (req, res) => {
  res.redirect('/public/artists_new.html');
});

app.get("/artists/:number", (req, res) => {
  const number = req.params.number;
  const detail = artists[ number ];
  res.render('artists_detail', { id: number, data: detail });
});

app.get("/artists/delete/:number", (req, res) => {
  artists.splice( req.params.number, 1 );
  res.redirect('/artists');
});

app.post("/artists", (req, res) => {
  const id = artists.length + 1;
  const rank = Number(req.body.rank);
  const name = req.body.name;
  const genre = req.body.genre;
  const playtime = Number(req.body.playtime);
  const song = req.body.song;
  artists.push( { id: id, rank: rank, name: name, genre: genre, playtime: playtime, song: song } );
  console.log( artists );
  res.redirect('/artists');
});

app.get("/artists/edit/:number", (req, res) => {
  const number = req.params.number;
  const detail = artists[ number ];
  res.render('artists_edit', { id: number, data: detail });
});

app.post("/artists/update/:number", (req, res) => {
  artists[req.params.number].rank = Number(req.body.rank);
  artists[req.params.number].name = req.body.name;
  artists[req.params.number].genre = req.body.genre;
  artists[req.params.number].playtime = Number(req.body.playtime);
  artists[req.params.number].song = req.body.song;
  console.log( artists );
  res.redirect('/artists');
});
app.get("/keiyo", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('db1', { data: station });
});

app.get("/keiyo_add", (req, res) => {
  let id = req.query.id;
  let code = req.query.code;
  let name = req.query.name;
  let newdata = { id: id, code: code, name: name };
  station.push( newdata );
  res.redirect('/public/keiyo_add.html');
});

app.get("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  res.render('keiyo2', {data: station2} );
});

// Create
app.get("/keiyo2/create", (req, res) => {
  res.redirect('/public/keiyo2_new.html');
});

app.get("/keiyo2/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
 res.render('keiyo2_detail', {id: number, data: detail} );
});
// Delete
app.get("/keiyo2/delete/:number", (req, res) => {
  // 本来は削除の確認ページを表示する
  // 本来は削除する番号が存在するか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2.splice( req.params.number, 1 );
  res.redirect('/keiyo2' );
});

// Create
app.post("/keiyo2", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const id = station2.length + 1;
  const code = req.body.code;
  const name = req.body.name;
  const change = req.body.change;
  const passengers = req.body.passengers;
  const distance = req.body.distance;
  station2.push( { id: id, code: code, name: name, change: change, passengers: passengers, distance: distance } );
  console.log( station2 );
  res.render('keiyo2', {data: station2} );
});

// Edit
app.get("/keiyo2/edit/:number", (req, res) => {
  // 本来ならここにDBとのやり取りが入る
  const number = req.params.number;
  const detail = station2[ number ];
  res.render('keiyo2_edit', {id: number, data: detail} );
});

// Update
app.post("/keiyo2/update/:number", (req, res) => {
  // 本来は変更する番号が存在するか，各項目が正しいか厳重にチェックする
  // 本来ならここにDBとのやり取りが入る
  station2[req.params.number].code = req.body.code;
  station2[req.params.number].name = req.body.name;
  station2[req.params.number].change = req.body.change;
  station2[req.params.number].passengers = req.body.passengers;
  station2[req.params.number].distance = req.body.distance;
  console.log( station2 );
  res.redirect('/keiyo2' );
});

app.get("/hello1", (req, res) => {
  const message1 = "Hello world";
  const message2 = "Bon jour";
  res.render('show', { greet1:message1, greet2:message2});
});

app.get("/hello2", (req, res) => {
  res.render('show', { greet1:"Hello world", greet2:"Bon jour"});
});

app.get("/icon", (req, res) => {
  res.render('icon', { filename:"./public/Apple_logo_black.svg", alt:"Apple Logo"});
});

app.get("/omikuji1", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.send( '今日の運勢は' + luck + 'です' );
});

app.get("/omikuji2", (req, res) => {
  const num = Math.floor( Math.random() * 6 + 1 );
  let luck = '';
  if( num==1 ) luck = '大吉';
  else if( num==2 ) luck = '中吉';

  res.render( 'omikuji2', {result:luck} );
});

app.get("/janken", (req, res) => {
  let hand = req.query.hand;
  let win = Number( req.query.win );
  let total = Number( req.query.total );
  console.log( {hand, win, total});
  const num = Math.floor( Math.random() * 3 + 1 );
  let cpu = '';
  let judgement = '';
  if( num==1 ) cpu = 'グー';
  else if( num==2 ) cpu = 'チョキ';
  else cpu = 'パー';
  // ここに勝敗の判定を入れる
  // 以下の数行は人間の勝ちの場合の処理なので，
  // 判定に沿ってあいこと負けの処理を追加する
  judgement = '勝ち';
  win += 1;
  total += 1;
  const display = {
    your: hand,
    cpu: cpu,
    judgement: judgement,
    win: win,
    total: total
  }
  res.render( 'janken', display );
});

app.listen(8080, () => console.log("Example app listening on port 8080!"));
