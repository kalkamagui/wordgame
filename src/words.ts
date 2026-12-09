// 2022 개정 영어과 교육과정 기본 어휘 중 초등 권장 800개 (data/words.json 과 1:1 대응)
// 형식: 영단어|한글 뜻|주제 코드   (뜻이 여러 개면 ", " 로 구분)
export const TOPICS: Record<string, string> = {
  an: '동물 친구 숲',
  fd: '맛있는 음식 마을',
  pp: '가족과 사람들',
  bd: '튼튼한 몸',
  sc: '즐거운 학교',
  hm: '우리 집 물건',
  cl: '옷과 색깔',
  nt: '숫자와 시간',
  na: '날씨와 자연',
  pl: '장소와 교통',
  sp: '운동과 취미',
  jb: '일과 세상',
  fe: '느낌과 모습',
  vb: '움직임 언덕',
  fn: '작은 말 동굴',
};

export const RAW = `
a|하나의|fn
about|~에 대해|fn
above|~위에|fn
across|가로질러|fn
act|행동하다|vb
add|더하다|vb
address|주소|hm
adult|어른|pp
afraid|무서워하는|fe
after|~후에|fn
afternoon|오후|nt
again|다시|fn
against|~에 반대하여|fn
age|나이|pp
ago|~전에|nt
agree|동의하다|vb
ahead|앞으로|fn
air|공기|na
airplane|비행기|pl
album|앨범|sp
all|모든|fn
almost|거의|fn
alone|혼자|fe
along|~을 따라|fn
already|이미|nt
alright|괜찮은|fe
also|또한|fn
always|항상|nt
and|그리고|fn
animal|동물|an
another|또 하나의|fn
answer|대답|sc
any|어떤|fn
apartment|아파트|hm
apple|사과|fd
area|지역|pl
arm|팔|bd
around|주위에|fn
arrive|도착하다|vb
art|미술|sc
as|~처럼|fn
ask|묻다|vb
at|~에|fn
aunt|이모, 고모|pp
autumn|가을|nt
away|떨어져|fn
baby|아기|pp
back|등, 뒤쪽|bd
bad|나쁜|fe
badminton|배드민턴|sp
bag|가방|sc
bake|굽다|vb
ball|공|sp
banana|바나나|fd
bank|은행|pl
base|기초|jb
baseball|야구|sp
basket|바구니|hm
basketball|농구|sp
bat|방망이, 박쥐|sp
bath|목욕|hm
be|~이다|vb
beach|해변|na
bear|곰|an
beauty|아름다움|fe
because|왜냐하면|fn
become|~이 되다|vb
bed|침대|hm
bee|벌|an
beef|소고기|fd
before|~전에|fn
begin|시작하다|vb
behind|~뒤에|fn
believe|믿다|vb
bell|종|hm
below|~아래에|fn
belt|허리띠|cl
beside|~옆에|fn
between|~사이에|fn
big|큰|fe
bike|자전거|pl
bill|계산서|jb
bird|새|an
birth|탄생|pp
biscuit|비스킷|fd
black|검은색|cl
blood|피|bd
blue|파란색|cl
board|칠판, 게시판|sc
boat|보트|pl
body|몸|bd
bone|뼈|bd
book|책|sc
borrow|빌리다|vb
both|둘 다|fn
bottle|병|hm
bottom|맨 아래|fn
box|상자|hm
boy|소년|pp
brave|용감한|fe
bread|빵|fd
break|깨다|vb
breakfast|아침 식사|fd
bridge|다리(건너는 곳)|pl
bright|밝은|fe
bring|가져오다|vb
brother|형, 오빠, 남동생|pp
brown|갈색|cl
brush|솔, 붓|hm
build|짓다|vb
burn|타다|vb
bus|버스|pl
business|사업|jb
busy|바쁜|fe
but|그러나|fn
butter|버터|fd
button|단추|cl
buy|사다|vb
by|~에 의해|fn
cake|케이크|fd
call|부르다, 전화하다|vb
camera|카메라|hm
camp|캠프|sp
campaign|캠페인|jb
can|~할 수 있다|fn
candy|사탕|fd
cap|모자|cl
car|자동차|pl
card|카드|hm
care|돌보다|vb
carrot|당근|fd
carry|나르다|vb
case|경우|jb
cash|현금|jb
cat|고양이|an
catch|잡다|vb
center|중심|pl
certain|확실한|fe
chair|의자|hm
chance|기회|jb
change|바꾸다|vb
cheap|값싼|fe
check|확인하다|vb
cheese|치즈|fd
chicken|닭|an
child|아이|pp
chocolate|초콜릿|fd
choose|고르다|vb
church|교회|pl
circle|원, 동그라미|sc
city|도시|pl
class|수업, 학급|sc
clean|깨끗한|fe
clear|맑은|na
clever|영리한|fe
climb|오르다|vb
clock|시계|hm
close|닫다|vb
clothes|옷|cl
cloud|구름|na
club|동아리|sc
coat|외투|cl
coffee|커피|fd
cold|추운|na
collect|모으다|vb
college|대학|sc
color|색깔|cl
come|오다|vb
comic|만화|sp
company|회사|jb
compute|계산하다|sc
condition|상태|jb
congratulate|축하하다|vb
control|조절하다|vb
cook|요리하다|vb
cookie|쿠키|fd
cool|시원한|na
corner|모퉁이|pl
cost|비용|jb
could|~할 수 있었다|fn
country|나라|jb
couple|한 쌍, 부부|pp
course|과정, 강좌|sc
court|경기장, 법정|sp
cousin|사촌|pp
cover|덮다|vb
cow|소|an
crayon|크레용|sc
cream|크림|fd
cross|건너다|vb
cry|울다|vb
culture|문화|jb
cup|컵|hm
curtain|커튼|hm
customer|손님|jb
cut|자르다|vb
dance|춤추다|sp
danger|위험|jb
dark|어두운|fe
date|날짜|nt
daughter|딸|pp
day|날, 하루|nt
dead|죽은|fe
death|죽음|pp
decide|결정하다|vb
deep|깊은|fe
delicious|맛있는|fd
design|디자인|sp
desk|책상|sc
dialogue|대화|sc
die|죽다|vb
difficult|어려운|fe
dinner|저녁 식사|fd
discuss|토론하다|vb
do|하다|vb
doctor|의사|jb
dog|개|an
doll|인형|hm
door|문|hm
double|두 배의|nt
doughnut|도넛|fd
down|아래로|fn
draw|그리다|vb
dream|꿈|fe
dress|원피스|cl
drink|마시다|vb
drive|운전하다|vb
drop|떨어뜨리다|vb
drum|북, 드럼|sp
dry|마른|fe
duck|오리|an
during|~동안|fn
ear|귀|bd
early|일찍|nt
earth|지구|na
east|동쪽|pl
eat|먹다|vb
egg|달걀|fd
eight|8, 여덟|nt
elephant|코끼리|an
eleven|11, 열하나|nt
end|끝|nt
energy|에너지|na
enough|충분한|fn
enter|들어가다|vb
evening|저녁|nt
every|모든|fn
example|예, 보기|sc
exercise|운동|sp
eye|눈(얼굴)|bd
face|얼굴|bd
fact|사실|sc
fail|실패하다|vb
fall|떨어지다, 가을|vb
family|가족|pp
fan|선풍기, 팬|hm
far|먼|fn
farm|농장|pl
fast|빠른|fe
fat|뚱뚱한|fe
father|아버지|pp
favorite|가장 좋아하는|fe
feel|느끼다|vb
festival|축제|sp
field|들판|na
fight|싸우다|vb
file|파일|sc
fill|채우다|vb
film|영화|sp
find|찾다|vb
fine|괜찮은, 좋은|fe
finger|손가락|bd
finish|끝내다|vb
fire|불|na
first|첫 번째|nt
fish|물고기|an
five|5, 다섯|nt
fix|고치다|vb
floor|바닥|hm
flower|꽃|na
fly|날다|vb
focus|집중하다|vb
food|음식|fd
fool|바보|pp
foot|발|bd
football|축구|sp
for|~을 위해|fn
forest|숲|na
forget|잊다|vb
fork|포크|hm
form|모양, 서식|sc
four|4, 넷|nt
fox|여우|an
free|자유로운, 무료의|fe
fresh|신선한|fd
friend|친구|pp
from|~로부터|fn
front|앞|fn
fruit|과일|fd
full|가득 찬|fe
fun|재미|fe
future|미래|nt
game|게임|sp
garden|정원|hm
gas|가스|na
gentleman|신사|pp
get|얻다|vb
girl|소녀|pp
give|주다|vb
glad|기쁜|fe
glass|유리잔, 유리|hm
go|가다|vb
goal|목표, 골|sp
god|신|jb
gold|금|na
good|좋은|fe
goodbye|안녕(헤어질 때)|fn
grandfather|할아버지|pp
grape|포도|fd
grass|풀, 잔디|na
gray|회색|cl
great|훌륭한|fe
green|초록색|cl
ground|땅|na
group|무리, 그룹|pp
grow|자라다|vb
guess|추측하다|vb
guitar|기타(악기)|sp
gum|껌|fd
guy|녀석, 남자|pp
habit|습관|fe
hair|머리카락|bd
hamburger|햄버거|fd
hand|손|bd
hang|걸다|vb
happy|행복한|fe
hard|단단한, 열심히|fe
hat|모자|cl
hate|싫어하다|vb
have|가지다|vb
he|그|fn
head|머리|bd
heart|심장, 마음|bd
heat|열|na
heavy|무거운|fe
hello|안녕(만날 때)|fn
helmet|헬멧|cl
help|돕다|vb
here|여기에|fn
hero|영웅|pp
high|높은|fe
hike|도보 여행하다|sp
hill|언덕|na
history|역사|sc
hit|치다|vb
hobby|취미|sp
hold|들다, 잡다|vb
holiday|휴일|nt
home|집|hm
homework|숙제|sc
honest|정직한|fe
hope|희망하다|vb
horse|말(동물)|an
hospital|병원|pl
hot|더운, 뜨거운|na
hour|시간(60분)|nt
house|집|hm
how|어떻게|fn
however|그러나|fn
human|인간|pp
hundred|100, 백|nt
hunt|사냥하다|vb
hurry|서두르다|vb
husband|남편|pp
I|나|fn
ice|얼음|na
idea|생각, 아이디어|sc
if|만약 ~라면|fn
image|이미지|sp
in|~안에|fn
inside|안쪽에|fn
internet|인터넷|sc
into|~안으로|fn
introduce|소개하다|vb
invite|초대하다|vb
issue|쟁점, 문제|jb
it|그것|fn
jacket|재킷|cl
jam|잼|fd
job|직업|jb
join|가입하다|vb
juice|주스|fd
jump|뛰다|vb
just|단지, 막|fn
keep|유지하다|vb
key|열쇠|hm
kick|차다|vb
kid|아이|pp
kill|죽이다|vb
kind|친절한|fe
king|왕|pp
kiss|입맞춤하다|vb
kitchen|부엌|hm
knife|칼|hm
know|알다|vb
lady|숙녀|pp
lake|호수|na
land|육지, 땅|na
large|큰|fe
laser|레이저|sc
last|마지막의|nt
late|늦은|nt
lazy|게으른|fe
learn|배우다|vb
left|왼쪽|fn
leg|다리(몸)|bd
lesson|수업|sc
letter|편지, 글자|sc
library|도서관|pl
lie|거짓말하다, 눕다|vb
life|삶|pp
light|빛|na
like|좋아하다|vb
line|선, 줄|sc
lion|사자|an
lip|입술|bd
listen|듣다|vb
little|작은|fe
live|살다|vb
long|긴|fe
look|보다|vb
love|사랑하다|vb
low|낮은|fe
luck|행운|fe
lunch|점심 식사|fd
mad|화난|fe
mail|우편|jb
make|만들다|vb
man|남자|pp
many|많은|fn
map|지도|pl
marathon|마라톤|sp
market|시장|pl
marry|결혼하다|vb
mathematics|수학|sc
may|~해도 된다|fn
meat|고기|fd
medal|메달|sp
meet|만나다|vb
member|회원|pp
memory|기억|sc
middle|중간|fn
might|~일지도 모른다|fn
milk|우유|fd
mind|마음|fe
miss|그리워하다, 놓치다|vb
model|모형, 모델|sp
money|돈|jb
monkey|원숭이|an
month|월, 달|nt
moon|달|na
morning|아침|nt
mother|어머니|pp
mountain|산|na
mouse|쥐|an
mouth|입|bd
move|움직이다|vb
movie|영화|sp
much|많은|fn
music|음악|sp
must|~해야 한다|fn
name|이름|pp
nation|국가|jb
nature|자연|na
near|가까운|fn
neck|목|bd
need|필요하다|vb
never|결코 ~않다|fn
new|새로운|fe
news|소식, 뉴스|jb
newspaper|신문|jb
next|다음의|nt
nice|멋진, 좋은|fe
night|밤|nt
nine|9, 아홉|nt
no|아니요|fn
north|북쪽|pl
nose|코|bd
not|~아니다|fn
note|메모|sc
notebook|공책|sc
nothing|아무것도 ~아님|fn
now|지금|nt
number|숫자|nt
nurse|간호사|jb
of|~의|fn
off|꺼진, 떨어져|fn
office|사무실|pl
often|자주|nt
oil|기름|fd
okay|좋아, 괜찮은|fn
old|늙은, 오래된|fe
on|~위에|fn
one|1, 하나|nt
only|오직|fn
open|열다|vb
or|또는|fn
orange|오렌지|fd
out|밖으로|fn
over|~너머, 끝난|fn
page|쪽, 페이지|sc
paint|칠하다|vb
pants|바지|cl
paper|종이|sc
parent|부모|pp
park|공원|pl
part|부분|fn
partner|짝, 동료|pp
party|파티|sp
pass|지나가다, 건네주다|vb
pay|지불하다|vb
pen|펜|sc
pencil|연필|sc
people|사람들|pp
piano|피아노|sp
pick|고르다, 따다|vb
picture|그림, 사진|sp
pig|돼지|an
pilot|조종사|jb
pink|분홍색|cl
pizza|피자|fd
place|장소|pl
plan|계획|sc
plastic|플라스틱|hm
play|놀다|vb
please|제발, 부디|fn
point|점, 요점|sc
police|경찰|jb
poor|가난한|fe
potato|감자|fd
power|힘|na
present|선물|hm
pretty|예쁜|fe
prince|왕자|pp
print|인쇄하다|vb
problem|문제|sc
program|프로그램|sc
project|프로젝트, 과제|sc
puppy|강아지|an
push|밀다|vb
put|놓다|vb
queen|여왕|pp
question|질문|sc
quick|빠른|fe
quiet|조용한|fe
quiz|퀴즈|sc
rabbit|토끼|an
race|경주|sp
radio|라디오|hm
rain|비|na
read|읽다|vb
ready|준비된|fe
recreation|레크리에이션, 오락|sp
red|빨간색|cl
remember|기억하다|vb
restaurant|식당|pl
restroom|화장실|pl
return|돌아오다|vb
ribbon|리본|cl
rich|부유한|fe
right|오른쪽, 옳은|fn
ring|반지|cl
river|강|na
road|도로|pl
robot|로봇|sc
rock|바위|na
room|방|hm
rose|장미|na
run|달리다|vb
sad|슬픈|fe
safe|안전한|fe
salad|샐러드|fd
sale|판매, 할인|jb
salt|소금|fd
same|같은|fn
sand|모래|na
sandwich|샌드위치|fd
save|구하다, 저축하다|vb
say|말하다|vb
school|학교|sc
science|과학|sc
scissors|가위|sc
score|점수|sp
sea|바다|na
season|계절|nt
second|두 번째, 초|nt
see|보다|vb
sell|팔다|vb
send|보내다|vb
service|서비스|jb
set|놓다, 세트|vb
seven|7, 일곱|nt
she|그녀|fn
ship|배|pl
shirt|셔츠|cl
shoe|신발|cl
shop|가게|pl
short|짧은|fe
should|~해야 한다|fn
show|보여주다|vb
shy|수줍은|fe
sick|아픈|bd
side|옆, 쪽|fn
sing|노래하다|vb
sister|언니, 누나, 여동생|pp
sit|앉다|vb
six|6, 여섯|nt
size|크기|cl
skate|스케이트 타다|sp
ski|스키 타다|sp
skin|피부|bd
skirt|치마|cl
sky|하늘|na
sleep|자다|vb
slow|느린|fe
small|작은|fe
smell|냄새 맡다|vb
smile|미소 짓다|vb
snow|눈(날씨)|na
so|그래서|fn
soccer|축구|sp
sock|양말|cl
soft|부드러운|fe
software|소프트웨어|sc
some|약간의|fn
son|아들|pp
song|노래|sp
sorry|미안한|fe
sound|소리|sp
soup|수프|fd
south|남쪽|pl
space|우주, 공간|na
spaghetti|스파게티|fd
speak|말하다|vb
speed|속도|pl
spoon|숟가락|hm
sport|스포츠|sp
spring|봄|nt
staff|직원|jb
stand|서다|vb
star|별|na
start|시작하다|vb
stay|머무르다|vb
steak|스테이크|fd
stone|돌|na
stop|멈추다|vb
store|가게|pl
story|이야기|sc
street|거리|pl
strong|강한|fe
study|공부하다|vb
style|스타일|cl
subway|지하철|pl
sugar|설탕|fd
summer|여름|nt
sun|태양|na
sure|확실한|fe
swim|수영하다|sp
table|탁자|hm
tail|꼬리|an
take|가져가다|vb
talk|이야기하다|vb
tall|키가 큰|fe
tape|테이프|hm
taste|맛보다|vb
taxi|택시|pl
teach|가르치다|vb
team|팀|sp
telephone|전화|hm
television|텔레비전|hm
tell|말하다|vb
ten|10, 열|nt
tennis|테니스|sp
tent|텐트|sp
test|시험|sc
textbook|교과서|sc
than|~보다|fn
thank|감사하다|vb
that|저것|fn
the|그|fn
there|거기에|fn
they|그들|fn
thing|것, 물건|hm
think|생각하다|vb
third|세 번째|nt
thirst|목마름|bd
thirteen|13, 열셋|nt
thirty|30, 서른|nt
this|이것|fn
three|3, 셋|nt
ticket|표, 티켓|pl
tiger|호랑이|an
time|시간|nt
tire|타이어|pl
to|~로|fn
today|오늘|nt
together|함께|fn
tomato|토마토|fd
tomorrow|내일|nt
tonight|오늘 밤|nt
too|너무, ~도|fn
tooth|이, 치아|bd
top|꼭대기|fn
touch|만지다|vb
town|마을|pl
toy|장난감|hm
track|트랙|sp
train|기차|pl
travel|여행하다|pl
tree|나무|na
trip|여행|pl
truck|트럭|pl
true|사실인|fe
try|시도하다|vb
turn|돌다|vb
twelve|12, 열둘|nt
twenty|20, 스물|nt
twenty-first|21번째|nt
twenty-second|22번째|nt
twenty-third|23번째|nt
twice|두 번|nt
two|2, 둘|nt
type|유형|sc
ugly|못생긴|fe
umbrella|우산|hm
uncle|삼촌|pp
under|~아래에|fn
understand|이해하다|vb
up|위로|fn
use|사용하다|vb
vegetable|채소|fd
very|매우|fn
video|비디오|sp
violin|바이올린|sp
visit|방문하다|vb
voice|목소리|bd
wait|기다리다|vb
wake|깨다|vb
walk|걷다|vb
wall|벽|hm
want|원하다|vb
war|전쟁|jb
warm|따뜻한|na
wash|씻다|vb
watch|지켜보다, 손목시계|vb
water|물|na
watermelon|수박|fd
way|방법, 길|pl
we|우리|fn
wear|입다|vb
weather|날씨|na
website|웹사이트|sc
wedding|결혼식|pp
week|주, 일주일|nt
weekend|주말|nt
weight|무게|bd
welcome|환영하다|vb
well|잘|fn
west|서쪽|pl
wet|젖은|na
what|무엇|fn
when|언제|fn
where|어디에|fn
white|흰색|cl
who|누구|fn
why|왜|fn
wife|아내|pp
will|~할 것이다|fn
win|이기다|vb
wind|바람|na
window|창문|hm
wine|포도주|fd
winter|겨울|nt
wish|바라다|vb
with|~와 함께|fn
woman|여자|pp
wood|나무, 목재|na
word|단어|sc
work|일하다|vb
world|세계|jb
worry|걱정하다|vb
write|쓰다|vb
wrong|틀린|fe
year|해, 년|nt
yellow|노란색|cl
yes|네|fn
yesterday|어제|nt
you|너, 당신|fn
young|어린|fe
zoo|동물원|an
`;

// RAW_MID: KICE 2022 basic-vocabulary list, ** words (middle school); meanings written by hand
export const RAW_MID = `
able|~할 수 있는|fe
absolute|절대적인|fe
accent|억양|sc
accept|받아들이다|vb
access|접근|vb
accident|사고|bd
account|계좌|jb
accuse|고발하다|vb
achieve|성취하다|vb
adapt|적응하다|vb
admire|존경하다|vb
admit|인정하다(시인)|vb
adopt|입양하다|vb
advance|전진하다|vb
advantage|이점|fe
adventure|모험|sp
advertize|광고하다|jb
advice|충고|sc
advise|조언하다|vb
affair|일(사건)|jb
affect|영향을 주다|vb
afford|~할 여유가 있다|vb
agent|대리인|jb
aid|도움|vb
aim|겨냥하다|vb
airline|항공사|pl
airport|공항|pl
alarm|경보|hm
alcohol|술|fd
alive|살아 있는|fe
allow|허락하다|vb
aloud|소리 내어|fn
alter|바꾸다(변경)|vb
although|비록 ~이지만|fn
altogether|전부|fn
amaze|놀라게 하다|vb
ambulance|구급차|pl
among|~ 사이에(셋 이상)|fn
amount|총액|nt
amuse|즐겁게 하다|vb
analysis|분석|sc
angel|천사|pp
anger|분노|fe
announce|발표하다|vb
annoy|짜증나게 하다|vb
annual|연간의|jb
ant|개미|an
anxious|불안한|fe
apart|떨어져|fn
appeal|호소하다|vb
appear|나타나다|vb
apply|지원하다|vb
appoint|임명하다|vb
appreciate|감사하다|vb
approach|접근하다|vb
appropriate|적절한|fe
argue|논쟁하다|vb
army|군대|jb
arrange|정리하다|vb
arrest|체포하다|vb
article|기사|sc
aside|한쪽으로|fn
asleep|잠든|bd
assess|평가하다|vb
assign|배정하다|vb
assist|돕다|vb
associate|동료(직급)|jb
assume|가정하다|vb
atmosphere|대기|na
attach|붙이다|vb
attack|공격하다|vb
attempt|시도하다|vb
attend|참석하다|sc
attention|주의|sc
attitude|태도|fe
attract|끌다|vb
audience|관객|pp
automatic|자동의|fe
average|평균|nt
avoid|피하다|vb
awake|깨어 있는|bd
award|상|sp
aware|알고 있는|fe
awkward|어색한|fe
background|배경|sc
bacon|베이컨|fd
balance|잔액|jb
balloon|풍선|sp
band|밴드|sp
bang|쾅 소리|na
bar|막대|hm
bare|벌거벗은|fe
bark|짖다|an
basis|기초|sc
battery|건전지|hm
battle|전투|jb
bay|만|na
bean|콩|fd
beat|이기다|sp
beer|맥주|fd
beg|구걸하다|vb
belief|믿음|fe
belong|속하다|vb
bench|벤치|hm
bend|구부리다|vb
beneath|~ 아래에|fn
benefit|이익을 얻다|vb
bet|내기하다|vb
beyond|~ 너머|fn
billion|10억|nt
bin|쓰레기통|hm
bind|묶다|vb
bit|조금|nt
bite|물다|vb
bitter|쓴|fd
blame|비난하다|vb
blank|빈|fe
blanket|담요|hm
bless|축복하다|vb
blind|눈먼|bd
block|덩어리|hm
blonde|금발의|bd
bloom|꽃이 피다|na
blow|불다|vb
boil|끓이다|fd
bomb|폭탄|jb
bond|유대|pp
boom|호황|jb
boot|장화|cl
bore|지루하게 하다|vb
boss|상사|jb
bother|귀찮게 하다|vb
bounce|튀다|sp
bow|인사하다|vb
bowl|그릇|hm
brain|뇌|bd
brake|브레이크|pl
branch|지점|jb
brand|상표|jb
breast|가슴(유방)|bd
breath|숨|bd
breathe|숨 쉬다|bd
brick|벽돌|hm
brief|짧은|fe
brilliant|훌륭한|fe
broad|넓은|fe
bubble|거품|na
budget|예산|jb
bug|벌레|an
bump|부딪치다|vb
bunch|다발|nt
burst|터지다|vb
bury|묻다|vb
bush|덤불|na
cable|케이블|hm
cage|새장|an
calculate|계산하다|sc
calendar|달력|nt
calm|침착한|fe
capable|유능한|fe
cape|곶|na
capital|수도|pl
captain|선장|pp
career|직업 경력|jb
carpet|카펫|hm
cart|수레|pl
cast|던지다|vb
castle|성|pl
catalogue|목록|sc
category|범주|sc
cause|일으키다|vb
ceiling|천장|hm
cell|세포|bd
century|세기|nt
chain|사슬|hm
chairman|회장|jb
challenge|도전하다|vb
champion|챔피언|sp
channel|채널|hm
character|성격|fe
characteristic|특징|fe
charge|요금|jb
charm|매력|fe
chart|도표|sc
chase|쫓다|vb
chat|수다 떨다|vb
cheek|뺨|bd
cheer|응원하다|sp
chest|가슴|bd
chew|씹다|bd
chief|우두머리|pp
chip|조각|fd
choice|선택|vb
chop|썰다|vb
cigarette|담배|hm
cinema|영화관|pl
circumstance|상황|fe
citizen|시민|pp
civil|시민의|jb
claim|주장하다|vb
clerk|점원|pp
click|클릭하다|vb
client|의뢰인|pp
cliff|절벽|na
climate|기후|na
clip|핀|hm
clue|단서|fe
coach|감독|sp
coal|석탄|na
coast|해안선|na
code|암호|sc
coin|동전|hm
combine|결합하다|vb
comedy|희극|sp
comfort|위로하다|vb
command|명령하다|vb
comment|논평|sc
commerce|상업|jb
committee|위원회|jb
common|흔한|fe
communicate|의사소통하다|vb
community|지역 사회|jb
compare|비교하다|vb
complain|불평하다|vb
complete|완전한|fe
complex|복잡한|fe
complicate|복잡하게 하다|vb
concentrate|집중하다|vb
concept|개념|sc
concern|걱정|fe
concert|음악회|sp
confirm|확인하다|vb
conflict|갈등|fe
confuse|혼란시키다|vb
connect|연결하다|vb
conscious|의식하는|fe
consider|숙고하다|vb
constant|끊임없는|fe
consume|소비하다|fd
contact|연락하다|vb
contain|포함하다|vb
content|내용|sc
contest|대회|sp
context|문맥|sc
continue|계속하다|vb
contract|계약|jb
contribute|기여하다|vb
converse|대화하다|vb
convince|납득시키다|vb
cop|경찰관|jb
cope|대처하다|vb
copy|복사하다|vb
correct|바로잡다|vb
cottage|오두막집|hm
cotton|면|cl
cough|기침|bd
council|의회(지방)|jb
count|세다|nt
countryside|시골|na
county|군|pl
crack|금|hm
crash|충돌하다|vb
crawl|기다|vb
create|만들어 내다|vb
credit|신용|jb
crime|범죄|jb
crisis|위기|fe
crisp|바삭한|fd
crowd|군중|pp
crown|왕관|cl
cruel|잔인한|fe
cure|치료하다|bd
curious|호기심 많은|fe
curl|곱슬곱슬하게 하다|vb
current|현재의|nt
cute|귀여운|fe
cycle|순환|na
damage|손상|vb
dare|감히 ~하다|vb
darling|사랑하는 사람|pp
dawn|새벽|nt
deal|거래하다|jb
debate|토론|sc
debt|부채|jb
deck|갑판|pl
decorate|장식하다|hm
defense|방어|sp
define|정의하다|sc
definite|확실한|fe
degree|학위|sc
delay|지연|jb
delight|기쁨|fe
deliver|배달하다|vb
demand|요구하다|vb
demonstrate|시연하다|vb
dentist|치과 의사|jb
deny|부인하다|vb
depend|의존하다|vb
depress|우울하게 하다|vb
describe|묘사하다|vb
desert|사막|na
deserve|~받을 만하다|vb
desire|욕망|fe
desperate|절박한|fe
despite|~에도 불구하고|fn
destroy|파괴하다|vb
detail|세부 사항|sc
detect|발견하다(탐지)|vb
determine|결심하다|vb
develop|발전시키다|vb
diary|일기|sc
dictionary|사전|sc
diet|식단|fd
dig|파다|vb
direct|직접적인|fe
dirt|먼지|hm
disappoint|실망시키다|vb
disc|원반|hm
discipline|규율|sc
disgust|혐오감|fe
dish|접시|hm
display|전시하다|vb
distance|거리|pl
district|지구|pl
disturb|방해하다(훼방)|vb
dive|잠수하다|sp
divide|나누다|vb
divorce|이혼|pp
document|문서|jb
dolphin|돌고래|an
domestic|국내의|pl
donate|기부하다|vb
doubt|의심하다|vb
dozen|12개|nt
drag|끌다|vb
drama|연극|sp
drug|약물|bd
due|~ 때문에(기한)|fn
dump|버리다|vb
dust|먼지(가루)|hm
duty|의무|jb
each|각각의|fn
earn|벌다|jb
ease|쉬움|fe
economy|경제|jb
edge|가장자리|pl
edit|편집하다|vb
educate|교육하다|sc
effect|효과|sc
effort|노력|fe
either|둘 중 하나|fn
elect|선출하다|vb
electric|전기의|hm
element|요소|sc
else|그 밖의|fn
embarrass|당황하게 하다|vb
emotion|감정|fe
emphasize|강조하다|vb
empire|제국|jb
employ|고용하다|jb
empty|빈|fe
enemy|적|pp
engage|참여시키다|vb
engine|엔진|pl
engineer|기술자|jb
enormous|막대한|fe
entertain|즐겁게 하다(접대)|vb
entire|전체의|nt
envelope|봉투|hm
equal|같은|nt
escape|탈출하다|vb
especial|특별한|fe
essay|수필|sc
establish|설립하다|vb
estimate|추정하다|sc
even|심지어|fn
event|사건|sc
ever|지금까지|fn
evidence|증거|sc
evil|악한|fe
exact|정확한|fe
examine|조사하다|vb
except|~을 제외하고|fn
exchange|교환하다|vb
excite|흥분시키다|vb
excuse|변명|vb
exhaust|지치게 하다|vb
exist|존재하다|vb
exit|출구|hm
expand|확장하다|vb
expect|기대하다|vb
expense|비용|jb
experience|경력|jb
experiment|실험|sc
expert|전문가|pp
explain|설명하다|sc
expose|드러내다|vb
express|표현하다|vb
extend|연장하다|vb
extra|추가의|nt
extreme|극심한|fe
factor|요인|sc
factory|공장|jb
faint|희미한|cl
fair|공정한|fe
faith|믿음(신앙)|fe
familiar|익숙한|fe
fancy|화려한|fe
fantastic|환상적인|fe
fascinate|매혹하다|vb
fashion|유행|cl
fault|잘못|fe
favor|호의|vb
fear|두려움|fe
feature|특징으로 하다|vb
fee|수수료|jb
feed|먹이다|vb
fellow|동료|pp
female|여성의|pp
fence|울타리|hm
fever|열|bd
few|거의 없는|nt
figure|숫자|nt
final|마지막의|nt
finance|재정|jb
firm|회사|jb
fit|맞다|cl
flag|깃발|jb
flame|불꽃|na
flash|번쩍이다|vb
flat|평평한|fe
flight|비행|pl
float|뜨다|vb
flood|홍수|na
flow|흐르다|vb
fog|안개|na
fold|접다|vb
folk|사람들|pp
follow|따라가다|vb
force|힘|sc
foreign|외국의|pl
forever|영원히|nt
forgive|용서하다|vb
forth|앞으로|fn
fortunate|운이 좋은|fe
fortune|재산(행운)|fe
forward|전달하다|vb
found|설립하다(재단)|vb
frame|틀|hm
frankly|솔직히|fn
freeze|얼다|vb
fright|공포|fe
frog|개구리|an
frustrate|좌절시키다|vb
fry|튀기다|fd
function|기능|sc
fund|기금|jb
fur|모피|cl
furniture|가구|hm
gain|얻다|vb
garage|차고|hm
gate|탑승구|pl
gather|모으다|vb
gear|장비|sp
general|일반적인|fe
gentle|온화한|fe
gesture|몸짓|sc
ghost|유령|pp
giant|거인|pp
gift|선물|pp
giraffe|기린|an
glance|흘끗 보다|vb
glory|영광|fe
glove|장갑|cl
glue|풀|sc
golf|골프|sp
gorgeous|아주 아름다운|fe
govern|통치하다|vb
grab|움켜잡다|vb
grace|우아함|fe
grade|성적|sc
grand|웅장한|fe
grant|주다|vb
graph|그래프|sc
greet|인사하다|vb
grocery|식료품|fd
guarantee|보증하다|vb
guard|경비원|jb
guest|손님|pp
guide|안내하다|vb
guilt|죄책감|fe
gun|총|jb
half|반|nt
hall|홀|hm
handle|다루다|vb
handsome|잘생긴|fe
happen|일어나다|vb
harm|해치다|vb
health|건강|bd
hear|듣다|vb
heaven|천국|fe
height|키|nt
helicopter|헬리콥터|pl
hell|지옥|fe
hesitate|망설이다|vb
hide|숨다|vb
highway|고속도로|pl
hint|힌트|sc
hire|고용하다|jb
hole|구멍|hm
honey|꿀|fd
honor|명예|fe
hotel|호텔|pl
hug|껴안다|vb
huge|거대한|fe
humor|유머|fe
hunger|배고픔|bd
hurt|다치게 하다|vb
identity|정체성|fe
ignore|무시하다|vb
ill|아픈(병든)|bd
illustrate|설명하다(예시)|vb
imagine|상상하다|vb
immediate|즉각적인|nt
impress|감명을 주다|vb
improve|향상시키다|vb
include|포함하다|vb
income|소득|jb
increase|증가하다|vb
indeed|정말로|fn
indicate|가리키다|vb
individual|개인|pp
industry|산업|jb
influence|영향을 미치다|vb
inform|알리다|vb
injure|부상을 입히다|vb
innocent|결백한|fe
insist|고집하다|vb
inspect|점검하다|vb
instance|사례|sc
instant|즉각적인(순간)|nt
instead|대신에|fn
instruct|지시하다|vb
instrument|악기|sp
insure|보험에 들다|vb
intend|의도하다|vb
intense|강렬한|fe
intent|의도|fe
interest|이자|jb
internal|내부의|fe
interrupt|방해하다|vb
invent|발명하다|vb
invest|투자하다|jb
investigate|조사하다(수사)|vb
involve|포함시키다|vb
iron|다리미|hm
island|섬|na
item|항목|sc
jaw|턱뼈|bd
jeans|청바지|cl
joke|농담|sp
journey|여행|pl
joy|기쁨|fe
judge|판사|jb
junior|손아래의|pp
justice|정의|jb
knee|무릎|bd
knock|두드리다|vb
knowledge|지식|sc
label|라벨|hm
labor|노동|jb
laboratory|실험실|sc
lack|부족|fe
lamb|새끼 양|an
lamp|등|hm
lane|좁은 길|pl
language|언어|sc
laugh|웃다|vb
law|법|jb
lawn|잔디밭|na
lawyer|변호사|jb
lay|놓다|vb
lead|이끌다|vb
leaf|잎|na
league|리그|sp
lean|기대다|vb
leap|뛰다|sp
leave|떠나다|vb
legal|합법적인|jb
lemon|레몬|fd
lend|빌려주다|vb
let|~하게 하다|vb
level|수준|sc
license|면허|jb
lid|뚜껑|hm
lift|들어 올리다|vb
limit|한계|nt
link|연결|vb
list|목록|sc
livingroom|거실|hm
load|짐|vb
loan|대출|jb
local|지역의|pl
locate|위치하다|vb
lock|잠그다|hm
log|통나무|na
loose|헐렁한|cl
lose|잃다|vb
loss|손실|jb
lot|많음|nt
loud|시끄러운|fe
machine|기계|hm
magazine|잡지|sc
magic|마법|sp
main|주된|fe
maintain|유지하다|vb
major|전공|sc
male|남성의|pp
manage|해내다|vb
manner|방식|fe
manufacture|제조하다|vb
mark|표시하다|vb
marvel|경이로움|fe
mask|가면|cl
mass|덩어리(대중)|nt
master|주인(대가)|pp
match|경기|sp
mate|짝|pp
matter|문제|sc
maximum|최대의|nt
maybe|아마도|fn
meal|식사|fd
mean|의미하다|vb
measure|측정하다|vb
medical|의학의|bd
medicine|약|bd
melon|멜론|fd
melt|녹다|vb
mental|정신의|bd
mention|언급하다|vb
menu|메뉴|fd
mess|엉망|fe
message|메시지|sc
metal|금속|na
method|방법|sc
microwave|전자레인지|hm
military|군대의|jb
mill|방앗간|pl
minor|작은(사소한)|fe
minute|분(시간)|nt
mirror|거울|hm
mission|임무|jb
mix|섞다|vb
modern|현대의|nt
moment|순간|nt
monitor|감시하다|vb
mood|기분|fe
moral|도덕의|fe
moreover|더욱이|fn
motion|움직임|sc
motor|전동기|hm
mount|오르다|vb
mud|진흙|na
muscle|근육|bd
museum|박물관|pl
mushroom|버섯|fd
mystery|신비|fe
nail|손톱(못)|bd
narrow|좁은|fe
native|토박이의|pp
navy|해군|jb
neat|단정한|fe
necessary|필요한|fe
neighbor|이웃|pp
neither|어느 쪽도 ~않다|fn
nerve|신경|bd
nest|둥지|an
net|그물|sp
noise|소음|na
none|아무도 ~않다|fn
noon|정오|nt
nor|~도 아니다|fn
notice|알아차리다|vb
nowadays|요즘|nt
nowhere|아무 데도|fn
nut|견과|fd
oak|떡갈나무|na
object|물건|hm
observe|관찰하다|vb
obvious|명백한|fe
occasion|경우|nt
occur|일어나다|vb
ocean|대양|na
odd|이상한(홀수)|fe
offer|제공하다|vb
officer|경찰관|jb
once|한 번|nt
opera|오페라|sp
operate|작동하다|vb
opinion|의견|sc
oppose|반대하다|vb
order|주문하다|vb
ordinary|평범한|fe
other|다른|fn
otherwise|그렇지 않으면|fn
ought|~해야 한다|fn
oven|오븐|hm
overall|전반적인|fe
own|소유하다|vb
pack|싸다|vb
pain|고통|bd
pair|한 쌍|nt
palace|궁전|pl
pan|냄비|hm
panic|공황|fe
parade|행진|sp
paragraph|단락|sc
pardon|용서|vb
particular|특정한|fe
past|과거|nt
path|길|na
patient|참을성 있는|fe
pattern|무늬|cl
pause|멈춤|vb
peace|평화|fe
pear|배(과일)|fd
pepper|후추|fd
per|~당|fn
perfect|완벽한|fe
perform|공연하다|sp
perhaps|아마도(혹시)|fn
period|기간|nt
person|사람|pp
pet|애완동물|an
photograph|사진|sp
physical|신체의|bd
picnic|소풍|sp
pie|파이|fd
piece|조각|nt
pile|더미|nt
pin|핀|hm
pine|소나무|na
pipe|파이프|hm
pitch|던지다|sp
pity|동정|fe
plain|평범한|fe
plane|비행기|pl
planet|행성|na
plant|심다|na
plate|접시(판)|hm
plenty|풍부함|nt
plus|더하기|nt
pocket|주머니|cl
poem|시|sc
poet|시인|jb
poison|독|na
pole|막대기(극)|na
policy|정책|jb
polite|예의 바른|fe
politics|정치|jb
pollute|오염시키다|vb
pool|웅덩이|na
pop|펑 터지다|vb
popular|인기 있는|fe
pork|돼지고기|fd
port|항구|pl
possess|소유하다(보유)|vb
possible|가능한|fe
post|게시하다|vb
pot|냄비(항아리)|hm
potential|잠재력|fe
pour|붓다|vb
powder|가루|fd
practical|실용적인|fe
practice|연습하다|sc
pray|기도하다|vb
prefer|선호하다|vb
pregnant|임신한|bd
prepare|준비하다|vb
presence|존재|fe
press|언론|sc
pretend|~인 척하다|vb
prevent|막다|vb
previous|이전의|nt
price|가격|jb
pride|자부심|fe
prime|주요한|fe
principle|원칙|sc
prison|감옥|pl
privacy|사생활|fe
private|사적인|fe
prize|상품|sp
probable|있을 법한|fe
proceed|나아가다|vb
process|과정|sc
produce|생산하다|vb
profession|직업(전문직)|jb
profit|이익|jb
progress|진전|sc
promise|약속하다|vb
promote|승진시키다|jb
pronounce|발음하다|vb
proper|적절한(알맞은)|fe
property|부동산|hm
propose|제안하다(청혼)|vb
protect|보호하다|vb
protest|항의하다|vb
proud|자랑스러운|fe
prove|증명하다|vb
provide|제공하다(공급)|vb
pub|술집|pl
public|공공의|fe
pull|당기다|vb
pump|펌프|hm
punch|주먹으로 치다|vb
punish|벌주다|jb
purchase|구매하다|jb
pure|순수한|fe
purple|보라색|cl
purpose|목적|sc
puzzle|퍼즐|sp
quality|품질|jb
quarter|4분의 1|nt
quit|그만두다|vb
quite|꽤|fn
quote|견적|jb
rail|철도|pl
rainbow|무지개|na
raise|임금 인상|jb
range|범위|nt
rapid|빠른|fe
rare|드문|fe
rat|쥐|an
rate|요율|jb
rather|오히려|fn
reach|도달하다|vb
react|반응하다|vb
real|진짜의|fe
reason|이유|sc
receive|받다|vb
recent|최근의|nt
recipe|조리법|fd
recognize|알아보다|vb
recommend|추천하다|vb
record|기록하다|vb
recover|회복하다|vb
reduce|줄이다|vb
refer|언급하다|vb
reflect|반영하다|vb
refuse|거절하다|vb
regard|간주하다|vb
region|지역|pl
register|등록하다(참가)|vb
regular|규칙적인|fe
relate|관련시키다|vb
relax|쉬다|vb
release|풀어주다|vb
relief|안도|fe
rely|의지하다|vb
remain|남아 있다|vb
remark|발언|sc
remind|상기시키다|vb
remove|제거하다|vb
rent|임대하다|hm
repair|수리하다|vb
repeat|반복하다|vb
replace|대체하다|vb
reply|대답하다|vb
report|보고서|jb
represent|대표하다|vb
request|요청하다|vb
require|요구하다(필요)|vb
research|연구|sc
reserve|예약하다|vb
resist|저항하다|vb
resource|자원|na
respect|존경하다|vb
respond|응답하다|vb
responsible|책임이 있는|fe
rest|휴식하다|vb
result|결과|sc
retire|은퇴하다|jb
rice|쌀|fd
ride|타다|vb
rise|오르다|vb
risk|위험|fe
rob|강탈하다|vb
rocket|로켓|na
role|역할|sp
roll|구르다|vb
roof|지붕|hm
root|뿌리|na
rope|밧줄|hm
rough|거친|fe
round|둥근|fe
route|길|pl
row|줄|nt
royal|왕실의|jb
rub|문지르다|vb
rude|무례한|fe
ruin|망치다|vb
rule|규칙|sc
rush|급히 가다|vb
sail|항해하다|pl
salary|월급|jb
sample|견본|jb
satisfy|만족시키다|vb
sauce|소스|fd
scale|규모|nt
scare|겁주다|vb
scarf|목도리|cl
scene|장면|sp
schedule|일정|nt
scratch|긁다|vb
scream|비명을 지르다|vb
screen|화면|hm
seal|봉인하다|vb
search|찾다|vb
seat|좌석|hm
secret|비밀|fe
secretary|비서|jb
section|부분(구역)|nt
secure|안전한(확보)|fe
seed|씨앗|na
seek|추구하다(찾다)|vb
seem|~처럼 보이다|vb
select|선택하다|vb
self|자신|pp
senior|손위의|pp
sense|감각|bd
sentence|문장|sc
separate|분리하다|vb
series|연속|nt
serious|진지한|fe
serve|섬기다(제공)|vb
session|회기|sc
settle|정착하다|vb
several|몇몇의|nt
sew|바느질하다|vb
sex|성(性)|pp
shade|색조|cl
shadow|그림자|na
shake|흔들다|vb
shall|~할 것이다|fn
shame|수치심|fe
shape|모양|sc
share|나누다|vb
sharp|날카로운|fe
shave|면도하다|vb
sheep|양|an
sheet|시트|hm
shelf|선반|hm
shell|껍데기|na
shelter|피난처|hm
shift|바꾸다(이동)|vb
shine|빛나다|vb
shock|충격|fe
shoot|쏘다|vb
shore|해안|na
shoulder|어깨|bd
shout|소리치다|vb
shower|샤워|hm
shut|닫다|vb
sight|시야|bd
sign|서명하다|jb
silly|어리석은|fe
silver|은색|cl
similar|비슷한|fe
simple|간단한|fe
since|~ 이래로|fn
single|단 하나의|nt
sink|가라앉다|vb
site|장소(현장)|pl
situate|위치시키다|vb
skill|기술|sc
slave|노예|pp
slide|미끄러지다|vb
slight|약간의|fe
slip|미끄러지다(실수)|vb
smart|영리한|fe
smash|부수다|vb
smoke|연기|na
smooth|매끄러운|fe
snack|간식|fd
snake|뱀|an
snap|부러뜨리다|vb
social|사회의|jb
society|사회|jb
soil|흙|na
soldier|군인|pp
solid|단단한|fe
solve|해결하다|sc
somewhat|다소|fn
soon|곧|nt
sore|아픈(쓰린)|bd
sort|종류|sc
soul|영혼|fe
sour|신|fd
source|원천|sc
spare|여분의|fe
species|종(생물)|an
specific|구체적인|fe
speech|연설|sc
spell|철자를 쓰다|sc
spend|쓰다(소비)|vb
spin|돌리다|vb
spirit|정신|fe
spoil|망치다(상하게)|vb
sponsor|후원자|jb
spot|지점|pl
spray|뿌리다|vb
spread|펴다|vb
spy|스파이|jb
square|정사각형|sc
stable|안정된|fe
stage|무대|sp
stairs|계단|hm
stamp|우표|hm
standard|기준|jb
stare|응시하다(쳐다보다)|vb
state|상태|fe
station|역|pl
steady|꾸준한|fe
steal|훔치다|vb
steam|증기|na
steel|강철|na
step|걸음|vb
stick|막대기|hm
still|여전히|fn
stir|젓다|vb
stock|주식|jb
stomach|위|bd
storm|폭풍|na
straight|곧은|fe
strange|이상한|fe
strategy|전략|sp
strawberry|딸기|fd
stream|시내|na
stress|스트레스|fe
stretch|늘이다|vb
strike|치다|vb
string|끈|hm
structure|구조물|hm
struggle|투쟁하다|vb
studio|스튜디오|pl
stuff|물건|hm
subject|과목|sc
succeed|성공하다|vb
success|성공|fe
such|그러한|fn
sudden|갑작스러운|fe
suffer|고통받다|vb
suggest|제안하다|vb
suit|정장|cl
sum|합계|nt
super|훌륭한|fe
supper|저녁 식사|fd
supply|공급하다|vb
support|지지하다|vb
suppose|추측하다|vb
surface|표면|sc
surprise|놀라게 하다|vb
surround|둘러싸다|vb
survey|설문조사|jb
survive|살아남다|vb
suspect|용의자|pp
swallow|삼키다|bd
sweater|스웨터|cl
sweep|쓸다|vb
sweet|달콤한|fd
swing|흔들다(그네)|vb
switch|스위치|hm
system|체계|sc
tale|이야기|sc
tank|탱크(수조)|hm
tap|두드리다(수도꼭지)|vb
target|목표물|sp
tax|세금|jb
tea|차|fd
tear|찢다(눈물)|vb
technique|기술(기법)|sc
technology|기술(과학)|sc
teenage|십대의|pp
temperature|온도|na
tend|~하는 경향이 있다|vb
tense|긴장한(팽팽한)|fe
term|용어|sc
terrible|끔찍한|fe
text|본문|sc
theater|극장|pl
then|그러고 나서|fn
theory|이론|sc
therefore|그러므로|fn
thick|두꺼운|fe
thief|도둑|pp
thin|얇은|fe
though|~이긴 하지만|fn
thousand|천|nt
threat|위협|fe
throat|목구멍|bd
through|~을 통해|fn
throw|던지다|vb
thus|따라서|fn
tide|조수|na
tie|묶다|vb
tight|꽉 끼는|cl
till|~까지|fn
tin|주석(깡통)|hm
tiny|아주 작은|fe
tip|팁|jb
title|제목|sc
toast|토스트|fd
toe|발가락|bd
toilet|변기|hm
tone|색의 농담|cl
tongue|혀|bd
tool|도구|hm
topic|화제|sc
total|합계|nt
tough|힘든|fe
tour|관광|pl
toward|~ 쪽으로|fn
towel|수건|hm
tower|탑|pl
trace|흔적|sc
trade|무역|jb
tradition|전통|jb
traffic|교통|pl
transfer|옮기다|vb
transport|운송하다|pl
trap|덫|an
tray|쟁반|hm
treat|대하다(치료)|vb
triangle|삼각형|sc
trick|속임수|fe
trouble|문제(어려움)|fe
trunk|나무줄기(트렁크)|na
trust|믿다|vb
truth|진실|fe
tune|곡조|sp
twin|쌍둥이|pp
twist|비틀다|vb
uniform|제복|cl
unit|단위|sc
unite|결합하다|vb
university|대학|sc
unless|~하지 않는 한|fn
until|~할 때까지|fn
upon|~ 위에|fn
upper|위쪽의|fe
upset|속상한|fe
valley|계곡|na
value|가치|fe
van|승합차|pl
various|다양한|nt
vary|다르다|vb
vehicle|탈것|pl
version|버전|sc
victim|피해자|pp
view|견해|sc
villa|별장|hm
village|마을|pl
violent|폭력적인|fe
vision|시력(비전)|bd
volume|양(부피)|nt
volunteer|자원봉사자|pp
vote|투표하다|jb
wage|임금|jb
warn|경고하다|vb
waste|낭비하다|vb
wave|파도|na
weak|약한|fe
weapon|무기|jb
weigh|무게를 재다|vb
whale|고래|an
wheel|바퀴|hm
whether|~인지 아닌지|fn
which|어느|fn
while|~하는 동안|fn
whisper|속삭이다|vb
whistle|휘파람|sp
whole|전체의|nt
wide|넓은|fe
wild|야생의|an
wing|날개|an
wipe|닦다|vb
wire|철사|hm
wise|현명한|fe
within|~ 이내에|fn
without|~ 없이|fn
wonder|궁금해하다|vb
wool|양모|cl
worth|~의 가치가 있는|fe
would|~할 것이다(과거)|fn
wound|상처|bd
wrap|싸다(포장)|vb
yell|소리치다(고함)|vb
yet|아직|fn
zebra|얼룩말|an
zero|영(0)|nt
`;

// RAW_HIGH: KICE 2022 basic-vocabulary list, unmarked words (high school); meanings written by hand
export const RAW_HIGH = `
abandon|버리다|vb
aboard|탑승한|pl
abort|중단하다|vb
abound|풍부하다|vb
abroad|해외로|pl
absent|결석한|sc
absorb|흡수하다|vb
abstract|추상적인|sc
absurd|터무니없는|fe
abuse|남용하다|vb
academy|학원|sc
accelerate|가속하다|vb
accommodate|수용하다|vb
accompany|동행하다|vb
accomplish|달성하다|vb
accord|일치하다|vb
accumulate|쌓다|vb
accurate|정밀한|fe
ache|아프다|bd
acid|산|na
acknowledge|인정하다|vb
acquire|습득하다|vb
acquisition|인수|jb
addict|중독자|pp
adequate|적절한|nt
adjust|조정하다|vb
administer|관리하다|jb
adolescent|청소년|pp
adverse|불리한|fe
advocate|옹호하다|vb
aesthetic|미적인|fe
agency|대리점|jb
agenda|안건|jb
aggress|공격하다(침략)|vb
agriculture|농업|jb
alert|경계하는|fe
alien|외계인|pp
alike|비슷한|fe
allocate|할당하다|vb
ally|동맹국|pp
alongside|~ 옆에|fn
alternate|번갈아 하다|vb
ambassador|대사|pp
ambition|야망|fe
analyze|분석하다|sc
anchor|닻|pl
ancient|고대의|nt
angle|각도|sc
anniversary|기념일|nt
anticipate|예상하다|vb
anxiety|불안|fe
apology|사과|fe
apparent|분명한|fe
approve|승인하다|jb
approximate|대략의|nt
architect|건축가|jb
arise|생기다|vb
arrow|화살|sp
artifice|기교|fe
aspect|측면|sc
aspire|열망하다|vb
assault|폭행|vb
assemble|조립하다|vb
assert|주장하다|vb
asset|자산|jb
assure|보증하다|vb
astonish|깜짝 놀라게 하다|vb
athlete|운동선수|sp
atom|원자|na
attribute|속성|sc
auction|경매|jb
authentic|진짜의|fe
author|저자|jb
avail|소용이 되다|vb
await|기다리다|vb
awe|경외감|fe
ban|금지하다|vb
bankrupt|파산한|jb
bargain|싸게 산 물건|jb
barrier|장벽|pl
beam|광선|na
beard|수염|bd
beast|짐승|an
behalf|이익(대신)|fn
behave|행동하다|vb
betray|배신하다|vb
bias|편견|fe
biography|전기|sc
biology|생물학|sc
blast|폭발|na
blend|섞다|vb
blink|눈을 깜빡이다|bd
blossom|꽃|na
bold|대담한|fe
boost|북돋우다|vb
border|국경|pl
boundary|경계|pl
breed|번식시키다|an
breeze|산들바람|na
broadcast|방송하다|sc
brute|짐승 같은 사람|pp
bulk|대량|nt
bull|황소|an
bully|괴롭히다|vb
bundle|묶음|nt
burden|짐|fe
butcher|정육점 주인|jb
buzz|윙윙거리다|vb
cancel|취소하다|vb
cancer|암|bd
candidate|후보자|pp
canvas|캔버스|sp
capture|붙잡다|vb
carve|조각하다|vb
cater|음식을 제공하다|vb
cattle|소 떼|an
caution|조심|fe
cave|동굴|na
cease|그치다|vb
celebrate|축하하다|vb
celebrity|유명 인사|pp
censor|검열하다|vb
certificate|증명서|sc
chamber|방|hm
chaos|혼돈|fe
charity|자선|jb
chef|요리사|fd
chemical|화학의|na
chill|냉기|na
chin|턱|bd
choir|합창단|sp
chorus|합창|sp
chronic|만성의|bd
circulate|돌리다|vb
cite|인용하다|vb
clap|박수 치다|vb
clash|충돌하다|vb
clause|절(문법)|sc
clay|점토|na
cling|매달리다|vb
clinic|진료소|bd
cluster|무리|nt
coincide|일치하다(동시 발생)|vb
collaborate|협업하다|vb
collapse|무너지다|vb
collar|옷깃|cl
colleague|동료|pp
colony|식민지|jb
column|칼럼|sc
combat|전투|jb
commit|저지르다|vb
commodity|상품(원자재)|jb
communist|공산주의자|pp
companion|동료(친구)|pp
compatible|양립하는|fe
compel|강요하다|vb
compensate|보상하다|vb
compete|경쟁하다|sp
compile|엮다|vb
complement|보완하다|vb
component|구성 요소|sc
compose|작곡하다|sp
compound|합성물|na
comprehend|이해하다|vb
comprise|구성하다|vb
compromise|타협하다|vb
conceal|숨기다|vb
conceive|생각해 내다|vb
conclude|결론짓다|vb
concrete|구체적인|fe
condemn|비난하다|vb
conduct|수행하다|vb
confer|협의하다|vb
confess|고백하다|vb
confide|털어놓다|vb
confine|가두다|vb
conform|따르다|vb
confront|맞서다|vb
congress|의회|jb
conscience|양심|fe
consent|동의|vb
conserve|보존하다(자연)|na
consist|이루어져 있다|vb
constitute|구성하다(이루다)|vb
constrain|제약하다|vb
construct|건설하다|vb
consult|상담하다|vb
contemporary|현대의|nt
contend|다투다|vb
continent|대륙|pl
contradict|모순되다|vb
contrary|반대의|fe
contrast|대조|sc
controversy|논란|fe
convene|소집하다|vb
convert|전환하다|vb
convey|전달하다|vb
convict|유죄를 선고하다|vb
cooperate|협력하다|vb
coordinate|조정하다|vb
copyright|저작권|jb
cord|끈|hm
core|핵심|fe
corn|옥수수|fd
corporate|기업의|jb
correspond|일치하다(편지)|vb
corridor|복도|hm
corrupt|부패한|fe
costume|의상|cl
counsel|상담하다|vb
counterpart|상대방|pp
coupon|쿠폰|jb
courage|용기|fe
craft|공예|sp
craze|열풍|fe
credible|믿을 수 있는|fe
creep|살금살금 기다|vb
crew|승무원|jb
criterion|기준|sc
critic|비평가|jb
crop|농작물|na
crucial|중대한|fe
cruise|유람선 여행|pl
crush|으깨다|vb
crystal|수정|na
cultivate|경작하다|vb
currency|통화|jb
curriculum|교육과정|sc
curry|카레|fd
curse|저주하다|vb
curve|곡선|sc
custody|보호|jb
custom|관습|jb
cynical|냉소적인|fe
dairy|유제품|fd
damp|축축한|na
dash|돌진하다|vb
database|데이터베이스|hm
datum|자료|sc
decade|십 년|nt
decay|썩다|vb
decent|괜찮은|fe
declare|선언하다|vb
decline|감소하다|vb
decrease|감소|nt
dedicate|바치다|vb
defeat|패배시키다|sp
defend|방어하다|vb
deficiency|결핍|fe
deficit|적자|jb
delegate|위임하다|vb
delete|삭제하다|vb
deliberate|고의의|fe
delicate|섬세한|fe
democracy|민주주의|jb
democrat|민주주의자|pp
demon|악마|pp
dense|빽빽한|fe
depart|출발하다|pl
depict|묘사하다(그리다)|vb
deposit|예금|jb
deprive|빼앗다|vb
derive|유래하다|vb
descend|내려가다|vb
designate|지정하다|vb
despair|절망|fe
destine|운명 짓다|vb
destiny|운명|fe
destruct|파괴하다|vb
detach|떼어 내다|vb
device|장치|hm
devil|악마|pp
devise|고안하다|vb
devote|헌신하다|vb
diabetes|당뇨병|bd
dictate|받아쓰게 하다|vb
differ|다르다|vb
dignity|존엄|fe
dimension|차원|sc
diminish|줄이다|vb
dine|식사하다|fd
dip|살짝 담그다|vb
diplomat|외교관|jb
disaster|재난|na
discourse|담화|sc
discriminate|차별하다|vb
dismiss|해고하다|vb
dispute|분쟁|fe
disrupt|방해하다(혼란)|vb
distinct|뚜렷한|fe
distinguish|구별하다|vb
distort|왜곡하다|vb
distract|산만하게 하다|vb
distribute|분배하다|vb
diverse|다양한|fe
divine|신성한|fe
domain|영역|sc
dominate|지배하다|vb
dose|복용량|bd
dot|점|sc
draft|초안을 작성하다|vb
drain|배수하다|vb
dread|두려워하다|vb
drill|훈련|sc
drown|익사하다|vb
dual|이중의|nt
dull|둔한|fe
dwell|거주하다|vb
dynamic|역동적인|fe
eager|열망하는|fe
efficient|효율적인|fe
elaborate|정교한|fe
electronic|전자의|hm
elegant|우아한|cl
elevate|올리다|vb
eliminate|제거하다|vb
elite|엘리트|pp
embassy|대사관|pl
embrace|포옹하다|vb
emerge|나타나다(출현)|vb
emergency|비상사태|bd
emit|내뿜다|vb
emphasis|강조|sc
encounter|마주치다|vb
endure|견디다|vb
enhance|높이다|vb
enterprise|기업(사업)|jb
enthusiastic|열광적인|fe
entry|입장|pl
environ|둘러싸다|vb
envy|부러움|fe
equip|갖추다|vb
era|시대|nt
erase|지우다|vb
erect|세우다|vb
err|실수하다|vb
essence|본질|fe
estate|재산|jb
ethic|윤리|sc
ethnic|민족의|pp
evacuate|대피하다|bd
evaluate|평가하다|sc
evitable|피할 수 있는|fe
evolution|진화|na
evolve|진화하다|vb
exaggerate|과장하다|vb
exceed|초과하다|vb
excel|뛰어나다|vb
excess|초과|nt
exclude|제외하다|vb
executive|임원|jb
exhibit|전시하다|pl
exotic|이국적인|fe
expertise|전문 지식|sc
explicit|명백한|fe
explode|폭발하다|vb
explore|탐험하다|vb
export|수출하다|jb
extent|정도|nt
external|외부의|fe
extinct|멸종된|an
extract|추출하다|vb
extraordinary|비범한|fe
eyebrow|눈썹|bd
fabric|직물|cl
facilitate|용이하게 하다|vb
facility|시설|pl
faculty|능력|sc
fade|희미해지다|vb
false|거짓의|fe
fame|명성|fe
fare|운임|jb
fasten|매다|vb
fate|운명|fe
federal|연방의|jb
ferry|나룻배|pl
fertile|비옥한|na
fiber|섬유|cl
fiction|소설|sc
fierce|사나운|fe
filter|거르다|vb
finite|유한한|nt
flavor|맛|fd
flaw|결점|fe
flee|달아나다|vb
flesh|살|bd
flexible|유연한|fe
flip|뒤집다|vb
flock|무리(새)|an
flourish|번영하다|vb
flush|붉어지다|vb
fond|좋아하는|fe
forbid|금지하다|vb
forecast|예보|na
forehead|이마|bd
format|형식|sc
former|이전의|nt
formula|공식|sc
foster|기르다(촉진)|vb
fountain|분수|pl
fraction|분수|nt
framework|뼈대|sc
frequent|잦은|fe
frost|서리|na
frown|찡그리다|vb
fuel|연료|na
fulfil|이행하다|vb
fundamental|근본적인|fe
funeral|장례식|pp
furnish|가구를 갖추다|vb
furthermore|게다가|fn
fury|격노|fe
fuse|녹이다(퓨즈)|vb
gallery|화랑|sp
gamble|도박하다|vb
gang|패거리|pp
gap|틈|nt
gasoline|휘발유|pl
gaze|응시하다|vb
gender|성별|pp
gene|유전자|bd
generate|발생시키다|vb
generous|너그러운|fe
genius|천재|pp
genuine|진짜의|fe
geography|지리|sc
geology|지질학|sc
glare|노려보다|vb
globe|지구본|sc
glow|빛나다|vb
goat|염소|an
graduate|졸업하다|sc
grain|곡물|fd
grasp|꽉 잡다|vb
grateful|감사하는|fe
grave|무덤|pl
greed|탐욕|fe
grief|슬픔|fe
grip|꽉 쥐다|vb
gross|총계의|nt
guardian|보호자|pp
guideline|지침|jb
gulf|걸프(만)|na
gymnasium|체육관|pl
habitat|서식지|an
halt|멈추다|vb
hammer|망치|hm
handicap|장애|bd
harbor|항구|pl
harmony|조화|sp
harsh|가혹한|fe
harvest|수확하다|fd
haunt|출몰하다|vb
hazard|위험 요소|bd
headquarters|본부|pl
heal|치유되다|bd
heel|발뒤꿈치|bd
heir|상속인|pp
hence|그러므로(결과)|fn
heritage|유산|jb
hierarchy|계층|sc
highlight|강조하다|vb
holy|신성한(성스러운)|fe
hook|갈고리|hm
horizon|수평선|na
horror|공포(영화)|fe
host|주인(손님맞이)|pp
hostile|적대적인|fe
household|가정|hm
hut|오두막|hm
hypothesis|가설|sc
ideal|이상적인|fe
identical|동일한|fe
ideology|이념|sc
illude|속이다|vb
imitate|모방하다|vb
immense|광대한|fe
immigrate|이민 오다|vb
immune|면역의|bd
impact|충격|sc
imperial|제국의|jb
implement|실행하다|vb
imply|암시하다|vb
import|수입하다|jb
impose|부과하다|vb
incentive|동기|fe
incident|사건(일)|sc
incline|기울이다|vb
incorporate|통합하다|vb
index|색인|sc
induce|유도하다|vb
infant|유아|pp
infect|감염시키다|vb
infer|추론하다|vb
inflate|부풀리다|vb
ingredient|재료|fd
inhabit|거주하다(서식)|vb
inherent|내재된|fe
inhibit|억제하다|vb
initial|처음의|nt
inject|주사하다|vb
inn|여관|pl
innovate|혁신하다|vb
input|입력|hm
inquire|문의하다|vb
insect|곤충|an
insert|끼우다|vb
insight|통찰력|fe
inspire|영감을 주다|vb
install|설치하다|vb
instinct|본능|an
institute|기관(연구소)|pl
insult|모욕하다|vb
integrate|통합시키다|vb
intellect|지성|fe
intelligent|똑똑한|fe
interfere|간섭하다|vb
interior|실내|hm
intermediate|중급의|sc
interpret|해석하다|vb
interval|간격|nt
intervene|개입하다|vb
intimate|친밀한|fe
intrigue|흥미를 끌다|vb
invade|침략하다|vb
irony|아이러니|sc
irritate|짜증나게 하다(자극)|vb
isolate|고립시키다|vb
jail|감옥|pl
jar|항아리|hm
jog|조깅하다|sp
joint|관절|bd
journal|학술지|sc
jury|배심원단|jb
keen|열정적인|fe
kit|도구 세트|hm
knight|기사|pp
knot|매듭|hm
ladder|사다리|hm
landscape|풍경|na
lap|무릎|bd
latter|후자의|fn
launch|출시하다|vb
laundry|세탁물|hm
leak|새다|vb
lease|임대차 계약|hm
leather|가죽|cl
lecture|강의|sc
legend|전설|sc
legislate|법을 제정하다|vb
legitimate|정당한|fe
leisure|여가|sp
liberal|자유로운|fe
liberty|자유|fe
likewise|마찬가지로|fn
linguistic|언어의|sc
liquid|액체|na
literature|문학|sc
logic|논리|sc
lone|외로운(홀로)|fe
loyal|충성스러운|fe
lump|덩어리|nt
luxury|사치|fe
magnet|자석|na
magnificent|장엄한|fe
manifest|분명히 하다|vb
manipulate|조작하다|vb
margin|여백|sc
marine|바다의|na
mature|성숙한|fe
mayor|시장(市長)|jb
meanwhile|그동안에|fn
mechanic|정비사|jb
mechanism|기계 장치|sc
mediate|중재하다|vb
medieval|중세의|nt
medium|중간의|fe
merchant|상인|jb
mere|단순한|fe
merge|합병하다|vb
merit|장점|fe
metropolitan|대도시의|pl
microphone|마이크|hm
migrate|이동하다(철새)|an
mild|순한|fe
million|백만|nt
mine|광산|pl
mineral|광물|na
minimal|최소의(미미한)|nt
minimum|최소의|nt
ministry|정부 부처|jb
miracle|기적|fe
missile|미사일|jb
mobile|움직이는|fe
mock|조롱하다|vb
mode|방식(모드)|sc
modify|수정하다|vb
moderate|적당한|fe
modest|겸손한(수수한)|fe
moist|촉촉한|fe
molecule|분자|na
monster|괴물|pp
monument|기념비|pl
mortal|죽을 운명의|fe
motive|동기(이유)|fe
multiple|배수|nt
murder|살인|jb
mutual|서로의|fe
myth|신화|sc
naive|순진한|fe
naked|벌거벗은|fe
narrate|이야기하다|vb
nasty|불쾌한|fe
needle|바늘|hm
negate|부정하다|vb
neglect|소홀히 하다|vb
negotiate|협상하다|jb
nephew|조카(남)|pp
network|네트워크|hm
neutral|중립의|fe
nevertheless|그럼에도 불구하고|fn
nightmare|악몽|bd
noble|고귀한|fe
nod|끄덕이다|vb
nominate|지명하다|vb
nonetheless|그렇더라도|fn
norm|규범|sc
novel|소설책|sc
nuclear|핵의|na
numerous|수많은|nt
obey|복종하다|vb
oblige|의무를 지우다|vb
obsess|사로잡다|vb
obtain|얻다|vb
occupy|차지하다|vb
offend|기분 상하게 하다|vb
opportune|시의적절한|fe
opt|선택하다(택하다)|vb
optimist|낙관주의자|pp
oral|구두의|sc
orbit|궤도|na
orchestra|오케스트라|sp
organ|장기|bd
orient|방향을 잡다|vb
origin|기원|sc
outcome|결과|sc
outline|윤곽|sc
output|산출|jb
outrage|분노(격분)|fe
outstanding|뛰어난|fe
overcome|극복하다|vb
overhead|머리 위의|fe
overlap|겹치다|vb
overlook|간과하다|vb
overnight|하룻밤 사이의|nt
oversea|해외의|pl
overwhelm|압도하다|vb
owe|빚지다|vb
pace|속도|nt
pad|패드|hm
pale|창백한|cl
palm|손바닥|bd
panel|패널|hm
parallel|평행한|fe
parliament|의회|jb
participate|참여하다|vb
particle|입자|na
passage|통로(구절)|sc
passenger|승객|pl
passion|열정|fe
passport|여권|pl
pat|쓰다듬다|vb
patch|헝겊 조각|cl
patent|특허|jb
pave|포장하다|vb
peak|정상|na
peasant|소작농|pp
peel|껍질을 벗기다|fd
peer|동료(또래)|pp
penalty|벌칙|sp
perceive|인지하다|vb
permanent|영구적인|nt
permit|허락하다|vb
persist|계속하다(고집)|vb
perspective|관점|sc
persuade|설득하다|vb
phase|단계|sc
phenomenon|현상|sc
philosophy|철학|sc
phrase|구|sc
physics|물리학|sc
pill|알약|bd
pinch|꼬집다|vb
pioneer|개척자|pp
platform|승강장|pl
plot|줄거리|sc
polish|윤을 내다|vb
poll|여론 조사|jb
pond|연못|na
populate|거주하다(인구)|vb
portion|부분|nt
portrait|초상화|sp
pose|자세를 취하다|vb
posit|가정하다|vb
praise|칭찬하다|vb
preach|설교하다|vb
precede|앞서다|nt
precise|정확한|fe
predator|포식자|an
predict|예측하다|vb
prejudice|편견|fe
premium|할증료|jb
prescribe|처방하다|vb
preserve|보존하다|fd
preside|주재하다|vb
presume|추정하다|vb
prevail|만연하다|vb
prey|먹이(사냥감)|an
priest|성직자|jb
primitive|원시의|nt
principal|교장|sc
prior|이전의(우선)|nt
privilege|특권|fe
professor|교수|sc
profile|옆모습|sc
profound|깊은|fe
prohibit|금지하다(막다)|vb
prominent|두드러진|fe
prompt|신속한|fe
proof|증거(증명)|sc
proportion|비율|nt
prospect|전망|fe
prosper|번창하다|vb
protein|단백질|fd
province|지방|pl
provoke|자극하다(도발)|vb
psychology|심리학|sc
publish|출판하다|vb
pupil|학생(제자)|sc
pursue|추구하다|vb
quantity|양|nt
questionnaire|설문지|sc
rage|격노|fe
rally|집회|jb
random|무작위의|fe
rank|등급|nt
rational|합리적인|fe
raw|날것의|fd
rear|뒤쪽의|fe
rebel|반역자|pp
receipt|영수증|jb
recruit|채용하다|jb
refine|정제하다|vb
reform|개혁하다|vb
refrigerate|냉장하다|vb
regret|유감|fe
regulate|규제하다|vb
reinforce|강화하다(보강)|vb
reject|거부하다|vb
relevant|관련 있는|fe
relieve|덜어 주다|vb
religion|종교|sc
reluctant|꺼리는|fe
remedy|치료법|bd
remote|외진|fe
republic|공화국|jb
reputation|평판|fe
rescue|구조하다|vb
resemble|닮다|vb
reside|거주하다(살다)|vb
resign|사임하다|jb
resolve|해결하다(결심)|vb
resort|휴양지|pl
restore|복원하다|vb
restrain|억제하다(제지)|vb
restrict|제한하다|vb
resume|이력서|jb
retail|소매|jb
retain|유지하다(보유)|vb
retreat|후퇴하다|vb
reveal|드러내다|vb
revenge|복수|fe
reverse|반대의|fe
revise|수정하다|vb
revive|되살리다|vb
revolution|혁명|jb
reward|보상|fe
rhythm|리듬|sp
rid|없애다|vb
ridicule|비웃다|vb
riot|폭동|jb
rival|경쟁자|pp
roar|으르렁거리다|an
roast|굽다(로스트)|fd
rod|막대|hm
romantic|낭만적인|fe
rot|썩다(부패)|vb
routine|일과|nt
rumor|소문|fe
rural|시골의|pl
sack|자루|hm
sacred|신성한(종교)|fe
sacrifice|희생|fe
satellite|위성|na
scan|살펴보다|vb
scandal|스캔들|jb
scarce|부족한|fe
scatter|흩뿌리다|vb
scheme|계획|sc
scholar|학자|jb
scope|범위(영역)|sc
scramble|서로 밀치다|vb
screw|나사|hm
sculpt|조각하다(새기다)|vb
sector|부문|jb
seize|붙잡다|vb
sensible|분별 있는|fe
sentiment|정서|fe
sequence|순서|nt
severe|심각한|fe
shallow|얕은|fe
sigh|한숨 쉬다|vb
silent|조용한|fe
simulate|흉내 내다|vb
simultaneous|동시의|nt
sin|죄|fe
skip|건너뛰다|vb
slice|조각(얇게)|fd
slim|날씬한|fe
slope|비탈|na
sneak|살금살금 가다|vb
soak|적시다|vb
soap|비누|hm
sociology|사회학|sc
sole|유일한|fe
sophisticate|세련되게 하다|vb
span|기간(폭)|nt
spark|불꽃(불똥)|na
spectacle|구경거리|sp
spectrum|스펙트럼|na
sphere|구(球)|sc
spill|엎지르다|vb
spit|뱉다|vb
splash|튀기다|vb
split|쪼개다|vb
spouse|배우자|pp
squeeze|짜다|vb
stack|쌓다|vb
stain|얼룩|hm
starve|굶주리다|fd
statistic|통계|sc
statue|조각상|pl
status|지위|jb
steep|가파른|fe
stem|줄기|na
stiff|뻣뻣한|fe
stimulate|자극하다|vb
stitch|바늘땀|cl
stove|난로|hm
strain|긴장|fe
strict|엄격한|fe
strip|벗기다(길고 가는 조각)|vb
stripe|줄무늬|cl
stroke|쓰다듬다|vb
submarine|잠수함|pl
submit|제출하다|vb
subscribe|구독하다|vb
substance|물질|na
substitute|대신하다|vb
subtle|미묘한|fe
suburb|교외|pl
suck|빨다|vb
suffice|충분하다|vb
suicide|자살|bd
suite|스위트룸|pl
summit|정상(회담)|jb
superb|최고의|fe
superior|우월한|fe
supervise|감독하다(관리)|vb
supplement|보충하다|vb
surgery|수술|bd
surrender|항복하다|vb
suspend|매달다(중단)|vb
sustain|지탱하다|vb
swear|맹세하다|vb
sweat|땀|bd
swell|부풀다|vb
swift|신속한|fe
symbol|상징|sc
sympathy|동정|fe
symphony|교향곡|sp
symptom|증상|bd
tackle|씨름하다(태클)|vb
tag|꼬리표|hm
talent|재능|fe
task|과업|jb
tease|놀리다|vb
telegraph|전보|hm
temple|절|pl
temporary|임시의|nt
tempt|유혹하다|vb
tenant|세입자|hm
tender|부드러운|fe
terminal|터미널|pl
terminate|종료하다|vb
terrace|테라스|hm
terrific|아주 멋진|fe
territory|영토|pl
terror|공포(테러)|fe
theme|주제|sc
therapy|치료|bd
thorough|철저한|fe
thread|실|cl
thrill|전율|fe
thumb|엄지손가락|bd
tick|똑딱거리다|vb
timber|목재|na
tissue|조직|bd
torture|고문|vb
toss|던지다(가볍게)|vb
toxic|독성의|fe
tragic|비극적인|fe
trail|오솔길|na
transact|거래하다(처리)|vb
transform|변형시키다|vb
transition|전환|sc
translate|번역하다|sc
transmit|전송하다|vb
treasure|보물|sp
treaty|조약|jb
tremendous|엄청난|fe
trend|추세|cl
tribe|부족|pp
trigger|방아쇠(유발하다)|vb
trim|다듬다|vb
triumph|승리|sp
troop|군대(병력)|jb
tube|관|hm
tunnel|터널|pl
turnover|매출액|jb
ultimate|궁극적인|fe
undergo|겪다|vb
underlie|기저에 놓이다|vb
undermine|약화시키다|vb
undertake|착수하다|vb
unify|통일하다|vb
unique|독특한|fe
universe|우주|na
update|갱신하다|vb
upward|위쪽으로|fn
urban|도시의|pl
urge|재촉하다|vb
utilize|활용하다|vb
utter|말하다(입 밖에 내다)|vb
vacate|비우다|vb
vaccine|백신|bd
vacuum|진공|na
vague|모호한|fe
valid|유효한|fe
vanish|사라지다(없어지다)|vb
vast|광대한|fe
venture|모험(벤처)|jb
verb|동사|sc
verse|시구|sc
versus|~ 대|fn
vertical|수직의|fe
vessel|그릇(배)|pl
veterinarian|수의사|jb
via|~을 경유하여|fn
vice|악덕|fe
victory|승리|sp
vigor|활기|fe
virgin|처녀(순결한)|pp
virtue|미덕|fe
virus|바이러스|bd
visible|눈에 보이는|fe
visual|시각의|fe
vital|필수적인(생명의)|fe
vivid|선명한|cl
vocabulary|어휘|sc
vocation|천직|jb
wander|돌아다니다|vb
warehouse|창고|pl
warrant|보증하다(정당화)|vb
wealth|부|jb
weave|짜다(엮다)|vb
weed|잡초|na
weird|기이한|fe
welfare|복지|jb
wheat|밀|fd
whereas|반면에|fn
whip|채찍|hm
wicked|사악한|fe
wit|재치|fe
withdraw|철회하다|vb
witness|목격자|pp
worship|숭배하다|vb
wreck|난파(잔해)|pl
yield|산출하다(양보)|vb
zone|지대|pl
`;

// RAW_TOEIC: my own selection of business-English words (not an official list)
export const RAW_TOEIC = `
invoice|청구서|jb
refund|환불|jb
warranty|품질 보증|jb
shipment|선적|jb
inventory|재고|jb
supplier|공급업체|jb
vendor|판매업체|jb
retailer|소매업자|jb
wholesale|도매|jb
merchandise|상품|jb
delivery|배송|jb
discount|할인|jb
promotion|판촉|jb
advertisement|광고|jb
logo|로고|jb
market share|시장 점유율|jb
competitor|경쟁사|jb
merger|합병|jb
subsidiary|자회사|jb
headquarter|본사|jb
department|부서|jb
division|사업부|jb
personnel|직원들|jb
payroll|급여 명부|jb
bonus|보너스|jb
supervisor|상사|jb
director|이사|jb
president|사장|jb
intern|인턴|jb
trainee|수습사원|jb
position|직위|jb
vacancy|공석|jb
qualification|자격|jb
reference|추천서|jb
orientation|오리엔테이션|jb
workshop|연수회|jb
seminar|세미나|jb
conference|회의|jb
minutes|회의록|jb
attendee|참석자|jb
presentation|발표|jb
proposal|제안서|jb
feedback|의견|jb
evaluation|평가|jb
performance|실적|jb
productivity|생산성|jb
efficiency|효율|jb
procedure|절차|jb
requirement|필요조건|jb
extension|연장|jb
priority|우선순위|jb
objective|목표|jb
revenue|수익|jb
tariff|관세|jb
payment|지불|jb
withdrawal|인출|jb
shareholder|주주|jb
dividend|배당금|jb
fiscal|회계의|jb
monthly|매월의|jb
audit|회계 감사|jb
accountant|회계사|jb
reimburse|상환하다|jb
authorize|권한을 부여하다|jb
fax|팩스|hm
photocopier|복사기|hm
printer|프린터|hm
projector|프로젝터|hm
cabinet|보관함|hm
stationery|문구류|hm
parcel|소포|hm
package|꾸러미|hm
equipment|장비|hm
hardware|하드웨어|hm
password|비밀번호|hm
download|내려받다|hm
upload|올리다|hm
attachment|첨부 파일|hm
browser|인터넷 브라우저|hm
online|온라인의|hm
maintenance|유지 보수|hm
malfunction|오작동|hm
replacement|교체품|hm
renovation|개조 공사|hm
construction|건설|hm
contractor|계약업자|hm
blueprint|설계도|hm
premises|구내|hm
lobby|로비|hm
cafeteria|구내식당|hm
parking|주차|hm
entrance|입구|hm
hallway|복도|hm
itinerary|여행 일정|pl
boarding|탑승|pl
departure|출발|pl
arrival|도착|pl
runway|활주로|pl
customs|세관|pl
baggage|수하물|pl
carry-on|기내 반입 가방|pl
layover|경유|pl
connection|연결편|pl
round-trip|왕복의|pl
one-way|편도의|pl
first-class|일등석의|pl
upgrade|등급 상향|pl
cancellation|취소|pl
voucher|이용권|pl
brochure|안내책자|pl
sightseeing|관광|pl
lodging|숙박|pl
check-in|투숙 수속|pl
check-out|퇴실 수속|pl
concierge|안내 직원|pl
valet|주차 대행|pl
rental|임대|pl
shuttle|셔틀버스|pl
commuter|통근자|pl
congestion|혼잡|pl
detour|우회로|pl
roadwork|도로 공사|pl
intersection|교차로|pl
avenue|대로|pl
venue|장소|pl
auditorium|강당|pl
convention|대회|pl
booth|부스|pl
banquet|연회|pl
catering|출장 요리|fd
waiter|종업원|fd
appetizer|전채 요리|fd
entree|주요리|fd
refreshment|다과|fd
nutritious|영양가 높은|fd
perishable|상하기 쉬운|fd
expire|만료되다|fd
physician|내과 의사|bd
prescription|처방전|bd
appointment|약속|bd
checkup|건강 검진|bd
insurance|보험|bd
coverage|보장 범위|bd
treatment|치료|bd
wellness|건강 증진|bd
fitness|건강|bd
precaution|예방 조치|bd
consumer|소비자|pp
resident|거주자|pp
visitor|방문객|pp
participant|참가자|pp
speaker|연사|pp
organizer|주최자|pp
representative|대표|pp
spokesperson|대변인|pp
specialist|전문가|pp
consultant|컨설턴트|pp
technician|기술자|pp
inspector|검사관|pp
receptionist|접수 담당자|pp
assistant|조수|pp
cashier|계산원|pp
custodian|관리인|pp
pedestrian|보행자|pp
courier|택배원|pp
tutor|가정교사|sc
enroll|등록하다|sc
registration|등록|sc
credential|자격증|sc
accreditation|인가|sc
instructor|강사|sc
trainer|훈련 담당자|sc
proficiency|능숙함|sc
fluent|유창한|sc
manual|설명서|sc
handout|유인물|sc
instruction|지시|sc
directions|사용법|sc
tutorial|사용 안내|sc
literacy|읽고 쓰는 능력|sc
publication|출판물|sc
editor|편집자|sc
subscription|구독|sc
newsletter|소식지|sc
headline|표제|sc
announcement|공지|sc
publicize|홍보하다|sc
ahead of schedule|예정보다 이르게|nt
behind schedule|예정보다 늦게|nt
promptly|즉시|nt
immediately|바로|nt
shortly|곧|nt
currently|현재|nt
formerly|이전에|nt
previously|이전에(앞서)|nt
subsequently|그 후에|nt
periodically|주기적으로|nt
regularly|정기적으로|nt
annually|매년|nt
biweekly|격주의|nt
roughly|대략|nt
nearly|거의|nt
exactly|정확히|nt
considerably|상당히|nt
significantly|크게|nt
substantial|상당한|nt
excessive|과도한|nt
fluctuate|오르내리다|nt
triple|세 배가 되다|nt
reschedule|일정을 변경하다|vb
notify|통지하다|vb
finalize|마무리하다|vb
oversee|감독하다|vb
fulfill|이행하다|vb
comply|준수하다|vb
enforce|시행하다|vb
unveil|공개하다|vb
advertise|광고하다|vb
renew|갱신하다|vb
relocate|이전하다|vb
outsource|외주를 주다|vb
innovative|혁신적인|fe
competitive|경쟁력 있는|fe
profitable|수익성 있는|fe
affordable|저렴한|fe
complimentary|무료의|fe
mandatory|의무적인|fe
optional|선택적인|fe
eligible|자격이 있는|fe
available|이용 가능한|fe
accessible|접근 가능한|fe
convenient|편리한|fe
durable|내구성 있는|fe
defective|결함 있는|fe
damaged|손상된|fe
outdated|구식의|fe
obsolete|쓸모없는|fe
pending|보류 중인|fe
overdue|기한이 지난|fe
effective|효과적인|fe
confidential|기밀의|fe
tentative|잠정적인|fe
comprehensive|포괄적인|fe
qualified|자격을 갖춘|fe
experienced|경험이 풍부한|fe
dedicated|헌신적인|fe
courteous|공손한|fe
satisfied|만족한|fe
apologize|사과하다|fe
inconvenience|불편|fe
sincerely|진심으로|fn
in addition|게다가|fn
as well as|~뿐만 아니라|fn
in case of|~의 경우에|fn
due to|~ 때문에|fn
owing to|~ 덕분에|fn
prior to|~ 전에|fn
subsequent to|~ 후에|fn
pursuant to|~에 따라|fn
in order to|~하기 위해|fn
provided that|~라는 조건으로|fn
as long as|~하는 한|fn
rather than|~보다는|fn
regardless of|~에 관계없이|fn
in spite of|~에도 불구하고|fn
on behalf of|~을 대신하여|fn
with regard to|~에 관해|fn
`;
