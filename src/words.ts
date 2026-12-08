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
