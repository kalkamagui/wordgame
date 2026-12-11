import type { Level } from './stage';
import { RAW_HP_EX } from './words-hp';
import { RAW_HP2_EX } from './words-hp2';
import { RAW_WK1_EX } from './words-wk1';

// One example sentence per elementary word (written by hand, not quoted from any book).
// Format: word|English sentence|한글 번역
const RAW_EX = `
a|I have a red ball.|나는 빨간 공이 하나 있어요.
about|This book is about a brave fox.|이 책은 용감한 여우에 대한 이야기예요.
above|The bird is flying above the tree.|새가 나무 위를 날고 있어요.
across|We walked across the bridge.|우리는 다리를 걸어서 건넜어요.
act|Let's act like animals.|동물처럼 행동해 보자.
add|Please add some sugar to the milk.|우유에 설탕을 조금 넣어 주세요.
address|Write your address on the card.|카드에 네 주소를 써 줘.
adult|An adult must go with the children.|어른이 아이들과 함께 가야 해요.
afraid|I am afraid of the dark.|나는 어둠이 무서워요.
after|We play after school.|우리는 방과 후에 놀아요.
afternoon|I read books in the afternoon.|나는 오후에 책을 읽어요.
again|Can you say it again?|다시 한 번 말해 줄래?
against|The ladder is against the wall.|사다리가 벽에 기대어 있어요.
age|What is your age?|네 나이는 몇 살이니?
ago|I met him two days ago.|나는 이틀 전에 그를 만났어요.
agree|I agree with you.|나는 네 생각에 동의해.
ahead|The park is straight ahead.|공원은 바로 앞에 있어요.
air|Fresh air is good for you.|맑은 공기는 몸에 좋아요.
airplane|The airplane is very fast.|비행기는 아주 빨라요.
album|I put the photos in an album.|나는 사진을 앨범에 넣었어요.
all|All the children are happy.|아이들이 모두 행복해요.
almost|It is almost time for lunch.|거의 점심시간이에요.
alone|She plays alone in the garden.|그녀는 정원에서 혼자 놀아요.
along|We walked along the river.|우리는 강을 따라 걸었어요.
already|I already did my homework.|나는 벌써 숙제를 했어요.
alright|Are you alright?|너 괜찮니?
also|I like pizza and I also like pasta.|나는 피자를 좋아하고 파스타도 좋아해요.
always|He always brushes his teeth.|그는 항상 이를 닦아요.
and|I have a cat and a dog.|나는 고양이와 개가 있어요.
animal|A tiger is a big animal.|호랑이는 큰 동물이에요.
another|Can I have another cookie?|쿠키 하나 더 먹어도 돼요?
any|Do you have any pets?|너는 반려동물이 있니?
apartment|We live in an apartment.|우리는 아파트에 살아요.
apple|I eat an apple every day.|나는 매일 사과를 먹어요.
area|This area is very quiet.|이 지역은 아주 조용해요.
arm|He broke his arm.|그는 팔이 부러졌어요.
around|The kids ran around the tree.|아이들이 나무 주위를 뛰어다녔어요.
arrive|The train will arrive soon.|기차가 곧 도착할 거예요.
art|I like art class.|나는 미술 시간이 좋아요.
as|She is as tall as her brother.|그녀는 오빠만큼 키가 커요.
ask|Please ask the teacher.|선생님께 여쭤보세요.
at|Meet me at the gate.|문 앞에서 만나자.
aunt|My aunt lives in Busan.|우리 이모는 부산에 살아요.
autumn|Leaves fall in autumn.|가을에는 나뭇잎이 떨어져요.
away|The bird flew away.|새가 날아갔어요.
baby|The baby is sleeping.|아기가 자고 있어요.
back|Put the bag on your back.|가방을 등에 메세요.
bad|The milk smells bad.|우유에서 안 좋은 냄새가 나요.
badminton|We play badminton in the park.|우리는 공원에서 배드민턴을 쳐요.
bag|My bag is heavy.|내 가방은 무거워요.
bake|Mom will bake a cake.|엄마가 케이크를 구우실 거예요.
ball|Throw the ball to me.|나한테 공을 던져 줘.
banana|Monkeys love bananas.|원숭이는 바나나를 좋아해요.
bank|The bank is next to the school.|은행은 학교 옆에 있어요.
base|The tower has a strong base.|그 탑은 튼튼한 기초를 가졌어요.
baseball|He plays baseball every Sunday.|그는 매주 일요일에 야구를 해요.
basket|The basket is full of apples.|바구니가 사과로 가득 찼어요.
basketball|I am good at basketball.|나는 농구를 잘해요.
bat|He hit the ball with a bat.|그는 방망이로 공을 쳤어요.
bath|I take a bath at night.|나는 밤에 목욕을 해요.
be|I want to be a doctor.|나는 의사가 되고 싶어요.
beach|We played on the beach.|우리는 해변에서 놀았어요.
bear|A bear lives in the forest.|곰은 숲에 살아요.
beauty|The beauty of the flower made me smile.|꽃의 아름다움에 미소가 지어졌어요.
because|I am happy because it is my birthday.|내 생일이라서 행복해요.
become|Tadpoles become frogs.|올챙이는 개구리가 돼요.
bed|I go to bed at nine.|나는 아홉 시에 잠자리에 들어요.
bee|A bee is on the flower.|벌 한 마리가 꽃 위에 있어요.
beef|We had beef for dinner.|우리는 저녁으로 소고기를 먹었어요.
before|Wash your hands before lunch.|점심 먹기 전에 손을 씻어라.
begin|The class will begin at nine.|수업은 아홉 시에 시작해요.
behind|The cat is behind the door.|고양이가 문 뒤에 있어요.
believe|I believe you.|나는 너를 믿어.
bell|The bell rang loudly.|종이 크게 울렸어요.
below|The fish swim below the boat.|물고기들이 배 아래에서 헤엄쳐요.
belt|He wears a black belt.|그는 검은 허리띠를 매고 있어요.
beside|Sit beside me.|내 옆에 앉아.
between|The park is between the school and the shop.|공원은 학교와 가게 사이에 있어요.
big|An elephant is big.|코끼리는 커요.
bike|I ride my bike to school.|나는 자전거를 타고 학교에 가요.
bill|Can we have the bill, please?|계산서 좀 주세요.
bird|A bird sings in the tree.|새가 나무에서 노래해요.
birth|The birth of the baby made everyone happy.|아기의 탄생에 모두가 기뻐했어요.
biscuit|I ate a biscuit with milk.|나는 우유와 함께 비스킷을 먹었어요.
black|The cat is black.|고양이는 검은색이에요.
blood|Blood is red.|피는 빨간색이에요.
blue|The sky is blue.|하늘은 파란색이에요.
board|The teacher writes on the board.|선생님이 칠판에 글씨를 쓰세요.
boat|We went fishing in a boat.|우리는 보트를 타고 낚시하러 갔어요.
body|Exercise is good for your body.|운동은 몸에 좋아요.
bone|The dog has a bone.|개가 뼈다귀를 물고 있어요.
book|I read a book every night.|나는 매일 밤 책을 읽어요.
borrow|Can I borrow your pencil?|네 연필 좀 빌려도 될까?
both|Both of my parents are teachers.|우리 부모님은 두 분 다 선생님이에요.
bottle|She drinks water from a bottle.|그녀는 병에 든 물을 마셔요.
bottom|The key is at the bottom of the bag.|열쇠는 가방 맨 아래에 있어요.
box|The toys are in the box.|장난감이 상자 안에 있어요.
boy|The boy is kicking a ball.|그 소년은 공을 차고 있어요.
brave|The brave boy saved the cat.|용감한 소년이 고양이를 구했어요.
bread|I eat bread for breakfast.|나는 아침으로 빵을 먹어요.
break|Don't break the glass.|유리잔을 깨지 마.
breakfast|We have breakfast at seven.|우리는 일곱 시에 아침을 먹어요.
bridge|The bridge is very long.|그 다리는 아주 길어요.
bright|The moon is bright tonight.|오늘 밤 달이 밝아요.
bring|Please bring your book tomorrow.|내일 책을 가져오세요.
brother|My brother is five years old.|내 남동생은 다섯 살이에요.
brown|The bear is brown.|그 곰은 갈색이에요.
brush|I brush my hair every morning.|나는 매일 아침 머리를 빗어요.
build|Birds build nests in trees.|새들은 나무에 둥지를 지어요.
burn|Paper burns easily.|종이는 쉽게 타요.
bus|I take the bus to school.|나는 버스를 타고 학교에 가요.
business|My uncle has a small business.|우리 삼촌은 작은 사업을 해요.
busy|Dad is busy today.|아빠는 오늘 바빠요.
but|I like soup, but I don't like carrots.|나는 수프는 좋아하지만 당근은 싫어해요.
butter|I put butter on the bread.|나는 빵에 버터를 발랐어요.
button|Press the red button.|빨간 단추를 누르세요.
buy|I want to buy a new bag.|나는 새 가방을 사고 싶어요.
by|The picture was drawn by my sister.|그 그림은 우리 언니가 그렸어요.
cake|We ate a birthday cake.|우리는 생일 케이크를 먹었어요.
call|Please call me tonight.|오늘 밤에 나한테 전화해 줘.
camera|She took a picture with her camera.|그녀는 카메라로 사진을 찍었어요.
camp|We went to camp in summer.|우리는 여름에 캠프에 갔어요.
campaign|Our class started a clean-up campaign.|우리 반은 깨끗이 하기 캠페인을 시작했어요.
can|I can swim.|나는 수영할 수 있어요.
candy|The candy is sweet.|그 사탕은 달콤해요.
cap|He wears a blue cap.|그는 파란 모자를 쓰고 있어요.
car|My dad drives a red car.|우리 아빠는 빨간 자동차를 운전해요.
card|I made a card for my mom.|나는 엄마를 위해 카드를 만들었어요.
care|Please care for the baby bird.|아기 새를 잘 돌봐 주세요.
carrot|Rabbits like carrots.|토끼는 당근을 좋아해요.
carry|Can you carry this bag?|이 가방 좀 들어 줄래?
case|In that case, let's stay home.|그런 경우라면 집에 있자.
cash|I paid in cash.|나는 현금으로 냈어요.
cat|The cat is sleeping on the sofa.|고양이가 소파에서 자고 있어요.
catch|Can you catch the ball?|공을 잡을 수 있니?
center|The fountain is in the center of the park.|분수는 공원 중심에 있어요.
certain|I am certain that he will come.|나는 그가 올 거라고 확신해요.
chair|Sit on the chair.|의자에 앉으세요.
chance|This is your last chance.|이것이 마지막 기회야.
change|I want to change my shirt.|나는 셔츠를 갈아입고 싶어요.
cheap|These pencils are cheap.|이 연필들은 값이 싸요.
check|Please check your answer.|답을 확인해 보세요.
cheese|Mice love cheese.|쥐는 치즈를 좋아해요.
chicken|We had fried chicken for dinner.|우리는 저녁으로 치킨을 먹었어요.
child|The child is drawing a picture.|아이가 그림을 그리고 있어요.
chocolate|I love chocolate ice cream.|나는 초콜릿 아이스크림을 아주 좋아해요.
choose|Choose one color.|색깔 하나를 고르세요.
church|The church is on the hill.|교회는 언덕 위에 있어요.
circle|Draw a circle on the paper.|종이에 동그라미를 그리세요.
city|Seoul is a big city.|서울은 큰 도시예요.
class|My class starts at nine.|내 수업은 아홉 시에 시작해요.
clean|My room is clean.|내 방은 깨끗해요.
clear|The sky is clear today.|오늘은 하늘이 맑아요.
clever|The clever fox found the key.|영리한 여우가 열쇠를 찾았어요.
climb|Monkeys climb trees.|원숭이는 나무에 올라가요.
clock|The clock is on the wall.|시계는 벽에 걸려 있어요.
close|Please close the door.|문을 닫아 주세요.
clothes|I wash my clothes on Sunday.|나는 일요일에 옷을 빨아요.
cloud|A white cloud is in the sky.|하얀 구름이 하늘에 있어요.
club|I joined the music club.|나는 음악 동아리에 들어갔어요.
coat|Wear a coat. It is cold.|외투를 입어. 추워.
coffee|My dad drinks coffee in the morning.|아빠는 아침에 커피를 드세요.
cold|The water is cold.|물이 차가워요.
collect|I collect stamps.|나는 우표를 모아요.
college|My sister goes to college.|우리 언니는 대학에 다녀요.
color|What color do you like?|너는 무슨 색을 좋아하니?
come|Please come to my party.|내 파티에 와 주세요.
comic|I read a comic book.|나는 만화책을 읽어요.
company|My mom works at a big company.|우리 엄마는 큰 회사에서 일해요.
compute|The computer can compute fast.|컴퓨터는 빠르게 계산할 수 있어요.
condition|The road is in good condition.|도로 상태가 좋아요.
congratulate|I congratulate you on your win.|네가 이긴 것을 축하해.
control|Use the remote to control the TV.|리모컨으로 텔레비전을 조절해요.
cook|My dad likes to cook.|우리 아빠는 요리하는 것을 좋아해요.
cookie|I baked a chocolate cookie.|나는 초콜릿 쿠키를 구웠어요.
cool|The wind is cool.|바람이 시원해요.
corner|The shop is on the corner.|가게는 모퉁이에 있어요.
cost|How much does it cost?|그건 얼마예요?
could|I could run fast when I was young.|나는 어렸을 때 빨리 달릴 수 있었어요.
country|Korea is a beautiful country.|한국은 아름다운 나라예요.
couple|The old couple walks in the park.|나이 드신 부부가 공원을 걸어요.
course|I am taking a swimming course.|나는 수영 강좌를 듣고 있어요.
court|They play tennis on the court.|그들은 코트에서 테니스를 쳐요.
cousin|My cousin is my best friend.|내 사촌은 내 가장 친한 친구예요.
cover|Cover the pot with a lid.|냄비에 뚜껑을 덮으세요.
cow|A cow gives us milk.|소는 우리에게 우유를 줘요.
crayon|I draw with a red crayon.|나는 빨간 크레용으로 그려요.
cream|I like cream on my cake.|나는 케이크에 크림이 올라간 게 좋아요.
cross|Look both ways before you cross the street.|길을 건너기 전에 양쪽을 살피세요.
cry|The baby began to cry.|아기가 울기 시작했어요.
culture|I like to learn about other cultures.|나는 다른 나라의 문화를 배우는 게 좋아요.
cup|I drank a cup of tea.|나는 차 한 잔을 마셨어요.
curtain|Open the curtain, please.|커튼을 열어 주세요.
customer|The customer bought two apples.|손님이 사과 두 개를 샀어요.
cut|Cut the apple in half.|사과를 반으로 자르세요.
dance|They dance to the music.|그들은 음악에 맞춰 춤을 춰요.
danger|There is danger near the river.|강 근처는 위험해요.
dark|It is dark outside.|바깥은 어두워요.
date|What is the date today?|오늘 날짜가 뭐예요?
daughter|She has one daughter.|그녀에게는 딸이 하나 있어요.
day|It is a sunny day.|화창한 날이에요.
dead|The flowers are dead.|꽃들이 죽었어요.
death|The death of the old tree made us sad.|늙은 나무가 죽어서 우리는 슬펐어요.
decide|I can't decide what to wear.|나는 뭘 입을지 결정을 못 하겠어요.
deep|The lake is very deep.|그 호수는 아주 깊어요.
delicious|This soup is delicious.|이 수프는 맛있어요.
design|I like the design of this bag.|나는 이 가방의 디자인이 마음에 들어요.
desk|My desk is near the window.|내 책상은 창가에 있어요.
dialogue|Read the dialogue with your friend.|친구와 함께 대화를 읽어 보세요.
die|Plants die without water.|식물은 물이 없으면 죽어요.
difficult|This question is difficult.|이 문제는 어려워요.
dinner|We eat dinner at six.|우리는 여섯 시에 저녁을 먹어요.
discuss|Let's discuss the plan.|계획에 대해 토론해 봅시다.
do|I do my homework after school.|나는 방과 후에 숙제를 해요.
doctor|The doctor is kind.|그 의사 선생님은 친절해요.
dog|My dog likes to run.|우리 개는 달리는 것을 좋아해요.
doll|She has a pretty doll.|그녀는 예쁜 인형이 있어요.
door|Knock on the door.|문을 두드리세요.
double|I want a double burger.|나는 두 겹짜리 버거를 먹고 싶어요.
doughnut|I ate a doughnut for a snack.|나는 간식으로 도넛을 먹었어요.
down|The ball rolled down the hill.|공이 언덕 아래로 굴러갔어요.
draw|Can you draw a cat?|고양이를 그릴 수 있니?
dream|I had a good dream last night.|나는 어젯밤 좋은 꿈을 꿨어요.
dress|She wore a yellow dress.|그녀는 노란 원피스를 입었어요.
drink|I drink milk every day.|나는 매일 우유를 마셔요.
drive|My uncle can drive a bus.|우리 삼촌은 버스를 운전할 수 있어요.
drop|Don't drop the egg.|달걀을 떨어뜨리지 마.
drum|He plays the drum well.|그는 북을 잘 쳐요.
dry|The towel is dry.|수건이 말라 있어요.
duck|The duck swims in the pond.|오리가 연못에서 헤엄쳐요.
during|I read a book during lunch.|나는 점심시간 동안 책을 읽었어요.
ear|A rabbit has long ears.|토끼는 귀가 길어요.
early|I wake up early.|나는 일찍 일어나요.
earth|The earth is round.|지구는 둥글어요.
east|The sun rises in the east.|해는 동쪽에서 떠요.
eat|Let's eat lunch together.|같이 점심 먹자.
egg|I had an egg for breakfast.|나는 아침으로 달걀을 먹었어요.
eight|I have eight pencils.|나는 연필이 여덟 자루 있어요.
elephant|The elephant has a long nose.|코끼리는 코가 길어요.
eleven|My brother is eleven years old.|우리 오빠는 열한 살이에요.
end|This is the end of the story.|이것이 이야기의 끝이에요.
energy|Kids have a lot of energy.|아이들은 에너지가 많아요.
enough|We have enough food.|우리는 음식이 충분해요.
enter|Please enter the room.|방으로 들어오세요.
evening|We walk in the evening.|우리는 저녁에 산책해요.
every|I brush my teeth every day.|나는 매일 이를 닦아요.
example|Can you give me an example?|예를 하나 들어 줄래?
exercise|Exercise makes you strong.|운동은 너를 튼튼하게 해 줘요.
eye|She has big brown eyes.|그녀는 크고 갈색인 눈을 가졌어요.
face|Wash your face.|세수하세요.
fact|It is a fact.|그건 사실이에요.
fail|Don't be afraid to fail.|실패하는 것을 두려워하지 마.
fall|Leaves fall in autumn.|가을에는 나뭇잎이 떨어져요.
family|I love my family.|나는 우리 가족을 사랑해요.
fan|Turn on the fan, please.|선풍기를 켜 주세요.
far|The school is not far.|학교는 멀지 않아요.
farm|There are cows on the farm.|농장에는 소들이 있어요.
fast|A cheetah runs fast.|치타는 빨리 달려요.
fat|The cat is fat.|그 고양이는 뚱뚱해요.
father|My father cooks well.|우리 아버지는 요리를 잘하세요.
favorite|Blue is my favorite color.|파란색은 내가 가장 좋아하는 색이에요.
feel|I feel happy today.|나는 오늘 기분이 좋아요.
festival|We went to the music festival.|우리는 음악 축제에 갔어요.
field|The kids play in the field.|아이들이 들판에서 놀아요.
fight|Don't fight with your friend.|친구와 싸우지 마.
file|Save the file on the computer.|그 파일을 컴퓨터에 저장하세요.
fill|Fill the cup with water.|컵에 물을 채우세요.
film|We watched a funny film.|우리는 웃긴 영화를 봤어요.
find|I can't find my key.|내 열쇠를 못 찾겠어요.
fine|I am fine, thank you.|저는 잘 지내요, 고마워요.
finger|I have ten fingers.|나는 손가락이 열 개예요.
finish|Finish your homework first.|숙제를 먼저 끝내라.
fire|Fire is hot.|불은 뜨거워요.
first|I am the first in line.|나는 줄에서 첫 번째예요.
fish|Fish live in water.|물고기는 물에 살아요.
five|There are five apples.|사과가 다섯 개 있어요.
fix|Dad can fix my bike.|아빠가 내 자전거를 고쳐 주실 수 있어요.
floor|The floor is wet.|바닥이 젖었어요.
flower|The flower smells nice.|그 꽃은 향기가 좋아요.
fly|Birds can fly.|새는 날 수 있어요.
focus|Focus on your work.|네 일에 집중해라.
food|I like Korean food.|나는 한국 음식을 좋아해요.
fool|Don't be a fool.|바보같이 굴지 마.
foot|My foot hurts.|발이 아파요.
football|They play football on Saturday.|그들은 토요일에 축구를 해요.
for|This gift is for you.|이 선물은 너를 위한 거야.
forest|Many animals live in the forest.|숲에는 많은 동물이 살아요.
forget|Don't forget your lunch box.|도시락을 잊지 마.
fork|Use a fork for the salad.|샐러드는 포크로 드세요.
form|Fill out this form.|이 서식을 작성해 주세요.
four|A dog has four legs.|개는 다리가 네 개예요.
fox|A fox has a big tail.|여우는 꼬리가 커요.
free|The museum is free today.|박물관은 오늘 무료예요.
fresh|These vegetables are fresh.|이 채소들은 신선해요.
friend|She is my best friend.|그녀는 내 가장 친한 친구예요.
from|I am from Korea.|나는 한국에서 왔어요.
front|The bus stops in front of the school.|버스는 학교 앞에 서요.
fruit|I eat fruit every day.|나는 매일 과일을 먹어요.
full|The bag is full of books.|가방이 책으로 가득 찼어요.
fun|The game was fun.|그 게임은 재미있었어요.
future|I want to be a teacher in the future.|나는 미래에 선생님이 되고 싶어요.
game|Let's play a game.|게임 하자.
garden|We grow flowers in the garden.|우리는 정원에서 꽃을 키워요.
gas|The car needs gas.|그 차는 기름이 필요해요.
gentleman|He is a kind gentleman.|그는 친절한 신사예요.
get|I get up at seven.|나는 일곱 시에 일어나요.
girl|The girl is reading a book.|그 소녀는 책을 읽고 있어요.
give|Give me your hand.|네 손을 줘 봐.
glad|I am glad to meet you.|만나서 기뻐요.
glass|I drank a glass of water.|나는 물 한 잔을 마셨어요.
go|Let's go to the park.|공원에 가자.
goal|Our goal is to win.|우리의 목표는 이기는 거예요.
god|People pray to God.|사람들은 신에게 기도해요.
gold|The ring is made of gold.|그 반지는 금으로 만들어졌어요.
good|You did a good job.|참 잘했어요.
goodbye|Say goodbye to your friends.|친구들에게 작별 인사를 하세요.
grandfather|My grandfather tells good stories.|우리 할아버지는 재미있는 이야기를 해 주세요.
grape|Grapes are sweet.|포도는 달아요.
grass|The cow eats grass.|소는 풀을 먹어요.
gray|The sky is gray today.|오늘 하늘은 회색이에요.
great|That is a great idea.|그거 정말 좋은 생각이야.
green|Frogs are green.|개구리는 초록색이에요.
ground|The ball fell on the ground.|공이 땅에 떨어졌어요.
group|We worked in a group.|우리는 모둠으로 활동했어요.
grow|Flowers grow in spring.|꽃은 봄에 자라요.
guess|Can you guess the answer?|정답을 맞혀 볼래?
guitar|He plays the guitar.|그는 기타를 쳐요.
gum|Don't chew gum in class.|수업 시간에 껌을 씹지 마세요.
guy|He is a nice guy.|그는 좋은 녀석이에요.
habit|Reading is a good habit.|독서는 좋은 습관이에요.
hair|She has long hair.|그녀는 머리가 길어요.
hamburger|I want a hamburger.|나는 햄버거가 먹고 싶어요.
hand|Raise your hand.|손을 드세요.
hang|Hang your coat on the hook.|외투를 걸이에 거세요.
happy|I am happy today.|나는 오늘 행복해요.
hard|The rock is hard.|그 바위는 단단해요.
hat|He wears a funny hat.|그는 우스운 모자를 쓰고 있어요.
hate|I hate carrots.|나는 당근이 싫어요.
have|I have two brothers.|나는 형제가 두 명 있어요.
he|He is my teacher.|그는 우리 선생님이에요.
head|My head hurts.|머리가 아파요.
heart|I put my hand on my heart.|나는 손을 가슴에 얹었어요.
heat|The heat from the sun is strong.|햇볕의 열이 강해요.
heavy|This box is heavy.|이 상자는 무거워요.
hello|Hello, my name is Jina.|안녕, 내 이름은 지나야.
helmet|Wear a helmet when you ride a bike.|자전거를 탈 때는 헬멧을 쓰세요.
help|Can you help me?|나 좀 도와줄래?
here|Come here.|이리 와.
hero|He is my hero.|그는 나의 영웅이에요.
high|The mountain is high.|그 산은 높아요.
hike|We like to hike on Sundays.|우리는 일요일마다 도보 여행하는 것을 좋아해요.
hill|The house is on the hill.|그 집은 언덕 위에 있어요.
history|I like history class.|나는 역사 시간을 좋아해요.
hit|He hit the ball far.|그는 공을 멀리 쳤어요.
hobby|My hobby is drawing.|내 취미는 그림 그리기예요.
hold|Hold my hand.|내 손을 잡아.
holiday|We go to the sea on holiday.|우리는 휴일에 바다에 가요.
home|I go home at four.|나는 네 시에 집에 가요.
homework|I finished my homework.|나는 숙제를 끝냈어요.
honest|He is an honest boy.|그는 정직한 소년이에요.
hope|I hope it is sunny tomorrow.|내일 날씨가 맑으면 좋겠어요.
horse|The horse runs fast.|말은 빨리 달려요.
hospital|My mom works at a hospital.|우리 엄마는 병원에서 일해요.
hot|The soup is hot.|수프가 뜨거워요.
hour|One hour is sixty minutes.|한 시간은 육십 분이에요.
house|Their house is big.|그들의 집은 커요.
how|How are you?|어떻게 지내?
however|It was cold. However, we went outside.|추웠어요. 그래도 우리는 밖으로 나갔어요.
human|A human has two legs.|사람은 다리가 두 개예요.
hundred|I have one hundred stickers.|나는 스티커가 백 장 있어요.
hunt|Lions hunt at night.|사자는 밤에 사냥해요.
hurry|Hurry up, or we'll be late.|서둘러, 안 그러면 늦어.
husband|Her husband is a chef.|그녀의 남편은 요리사예요.
I|I am nine years old.|나는 아홉 살이에요.
ice|Ice is cold.|얼음은 차가워요.
idea|I have a good idea.|나한테 좋은 생각이 있어.
if|If it rains, we will stay home.|비가 오면 우리는 집에 있을 거예요.
image|I can see the image on the screen.|화면에서 이미지가 보여요.
in|The book is in the bag.|책은 가방 안에 있어요.
inside|It is warm inside.|안은 따뜻해요.
internet|I use the internet for homework.|나는 숙제를 하려고 인터넷을 써요.
into|The cat jumped into the box.|고양이가 상자 안으로 뛰어들었어요.
introduce|Let me introduce my friend.|내 친구를 소개할게.
invite|I will invite you to my party.|너를 내 파티에 초대할게.
issue|That is a big issue.|그건 큰 문제예요.
it|It is a nice day.|좋은 날이에요.
jacket|Put on your jacket.|재킷을 입어라.
jam|I like strawberry jam.|나는 딸기잼을 좋아해요.
job|My dad has a good job.|우리 아빠는 좋은 직업을 갖고 계세요.
join|Please join our team.|우리 팀에 들어와 주세요.
juice|I drink orange juice.|나는 오렌지 주스를 마셔요.
jump|The rabbit can jump high.|토끼는 높이 뛸 수 있어요.
just|I just got home.|나는 막 집에 왔어요.
keep|Keep the door closed.|문을 닫아 두세요.
key|I lost my key.|열쇠를 잃어버렸어요.
kick|Kick the ball to me.|나한테 공을 차 줘.
kid|The kid is playing in the sand.|아이가 모래에서 놀고 있어요.
kill|Don't kill the bugs.|벌레를 죽이지 마.
kind|She is kind to everyone.|그녀는 모두에게 친절해요.
king|The king lives in a big castle.|왕은 큰 성에 살아요.
kiss|She kissed her baby goodnight.|그녀는 아기에게 잘 자라고 입을 맞췄어요.
kitchen|Mom is cooking in the kitchen.|엄마는 부엌에서 요리하고 계세요.
knife|Be careful with the knife.|칼을 조심해서 쓰세요.
know|I know the answer.|나는 정답을 알아요.
lady|The lady is walking her dog.|그 숙녀는 개를 산책시키고 있어요.
lake|We swam in the lake.|우리는 호수에서 수영했어요.
land|The plane will land soon.|비행기가 곧 땅에 내릴 거예요.
large|He has a large dog.|그는 큰 개를 키워요.
laser|The laser light is bright.|레이저 불빛은 밝아요.
last|This is the last page.|이것이 마지막 쪽이에요.
late|I am late for school.|나는 학교에 늦었어요.
lazy|The cat is lazy today.|그 고양이는 오늘 게을러요.
learn|I learn English at school.|나는 학교에서 영어를 배워요.
left|Turn left at the corner.|모퉁이에서 왼쪽으로 도세요.
leg|My leg hurts.|다리가 아파요.
lesson|The piano lesson starts at four.|피아노 수업은 네 시에 시작해요.
letter|I wrote a letter to my friend.|나는 친구에게 편지를 썼어요.
library|I borrow books from the library.|나는 도서관에서 책을 빌려요.
lie|Don't lie to me.|나한테 거짓말하지 마.
life|Life is beautiful.|삶은 아름다워요.
light|Turn on the light.|불을 켜 주세요.
like|I like ice cream.|나는 아이스크림을 좋아해요.
line|Stand in line.|줄을 서세요.
lion|The lion is the king of animals.|사자는 동물의 왕이에요.
lip|She has red lips.|그녀는 입술이 빨개요.
listen|Listen to the music.|음악을 들어 보세요.
little|I have a little dog.|나는 작은 강아지가 있어요.
live|I live in Seoul.|나는 서울에 살아요.
long|The snake is long.|뱀은 길어요.
look|Look at the sky.|하늘을 봐.
love|I love my mom.|나는 엄마를 사랑해요.
low|The table is low.|그 탁자는 낮아요.
luck|Good luck on your test!|시험 잘 보길 빌어!
lunch|We eat lunch at noon.|우리는 정오에 점심을 먹어요.
mad|Dad was mad about the mess.|아빠는 어질러진 것에 화가 나셨어요.
mail|I got mail today.|오늘 우편물을 받았어요.
make|Let's make a snowman.|눈사람을 만들자.
man|The man is reading a paper.|그 남자는 신문을 읽고 있어요.
many|There are many stars tonight.|오늘 밤은 별이 많아요.
map|Look at the map.|지도를 보세요.
marathon|My uncle ran a marathon.|우리 삼촌은 마라톤을 뛰었어요.
market|We buy fruit at the market.|우리는 시장에서 과일을 사요.
marry|They will marry in May.|그들은 5월에 결혼할 거예요.
mathematics|Mathematics is my favorite subject.|수학은 내가 가장 좋아하는 과목이에요.
may|May I go to the toilet?|화장실에 가도 되나요?
meat|I don't eat meat.|나는 고기를 먹지 않아요.
medal|He won a gold medal.|그는 금메달을 땄어요.
meet|Nice to meet you.|만나서 반가워요.
member|I am a member of the club.|나는 그 동아리의 회원이에요.
memory|I have a good memory.|나는 기억력이 좋아요.
middle|The cat sat in the middle of the room.|고양이는 방 한가운데 앉았어요.
might|It might rain tomorrow.|내일 비가 올지도 몰라요.
milk|I drink milk every morning.|나는 매일 아침 우유를 마셔요.
mind|I changed my mind.|나는 마음을 바꿨어요.
miss|I miss my grandma.|나는 할머니가 보고 싶어요.
model|He made a model airplane.|그는 모형 비행기를 만들었어요.
money|I save my money.|나는 돈을 모아요.
monkey|The monkey ate a banana.|원숭이가 바나나를 먹었어요.
month|January is the first month.|1월은 첫 번째 달이에요.
moon|The moon is round tonight.|오늘 밤 달이 둥글어요.
morning|I wake up early in the morning.|나는 아침에 일찍 일어나요.
mother|My mother is kind.|우리 어머니는 다정하세요.
mountain|We climbed a high mountain.|우리는 높은 산에 올랐어요.
mouse|A mouse ran under the bed.|쥐가 침대 밑으로 달려갔어요.
mouth|Open your mouth.|입을 벌리세요.
move|Don't move.|움직이지 마.
movie|We watched a movie.|우리는 영화를 봤어요.
much|I don't have much time.|나는 시간이 많지 않아요.
music|I listen to music.|나는 음악을 들어요.
must|You must wear a helmet.|너는 헬멧을 써야 해.
name|My name is Minho.|내 이름은 민호예요.
nation|Korea is a small nation.|한국은 작은 나라예요.
nature|I love nature.|나는 자연을 사랑해요.
near|My house is near the park.|우리 집은 공원 가까이에 있어요.
neck|A giraffe has a long neck.|기린은 목이 길어요.
need|I need a pencil.|나는 연필이 필요해요.
never|I never eat spicy food.|나는 매운 음식을 절대 안 먹어요.
new|I got a new bag.|나는 새 가방을 받았어요.
news|Did you hear the news?|그 소식 들었니?
newspaper|Grandpa reads the newspaper.|할아버지는 신문을 읽으세요.
next|See you next week.|다음 주에 만나요.
nice|You have a nice room.|너는 방이 멋져.
night|The stars come out at night.|별은 밤에 나와요.
nine|School starts at nine.|학교는 아홉 시에 시작해요.
no|No, thank you.|아니요, 괜찮아요.
north|Birds fly north in summer.|새들은 여름에 북쪽으로 날아가요.
nose|The elephant has a long nose.|코끼리는 코가 길어요.
not|I am not hungry.|나는 배고프지 않아요.
note|I wrote a note for my mom.|나는 엄마에게 메모를 남겼어요.
notebook|I write in my notebook.|나는 공책에 글을 써요.
nothing|There is nothing in the box.|상자 안에는 아무것도 없어요.
now|I am eating now.|나는 지금 먹고 있어요.
number|My lucky number is seven.|내 행운의 숫자는 7이에요.
nurse|The nurse is kind.|간호사 선생님은 친절해요.
of|This is a picture of my family.|이것은 우리 가족 사진이에요.
off|Turn off the light.|불을 끄세요.
office|My dad is at the office.|아빠는 사무실에 계세요.
often|I often play soccer.|나는 축구를 자주 해요.
oil|Cars need oil.|자동차에는 기름이 필요해요.
okay|Is it okay if I sit here?|여기 앉아도 괜찮을까요?
old|My grandfather is old.|우리 할아버지는 연세가 많으세요.
on|The book is on the desk.|책이 책상 위에 있어요.
one|I have one sister.|나는 언니가 한 명 있어요.
only|I have only one pencil.|나는 연필이 하나밖에 없어요.
open|Open your book.|책을 펴세요.
or|Do you want tea or milk?|차를 마실래, 우유를 마실래?
orange|I like orange juice.|나는 오렌지 주스를 좋아해요.
out|The cat went out.|고양이가 밖으로 나갔어요.
over|The plane flew over the city.|비행기가 도시 위를 날아갔어요.
page|Open to page ten.|10쪽을 펴세요.
paint|Let's paint the wall blue.|벽을 파랗게 칠하자.
pants|I need new pants.|나는 새 바지가 필요해요.
paper|Give me a sheet of paper.|종이 한 장만 주세요.
parent|My parents are kind.|우리 부모님은 다정하세요.
park|We play in the park.|우리는 공원에서 놀아요.
part|This is the best part of the movie.|이건 영화에서 가장 좋은 부분이에요.
partner|Work with a partner.|짝과 함께 하세요.
party|I am going to a birthday party.|나는 생일 파티에 가요.
pass|Please pass me the salt.|소금 좀 건네주세요.
pay|I will pay for lunch.|점심값은 내가 낼게.
pen|I write with a blue pen.|나는 파란 펜으로 써요.
pencil|Sharpen your pencil.|연필을 깎으세요.
people|Many people are in the park.|공원에 사람들이 많아요.
piano|She plays the piano well.|그녀는 피아노를 잘 쳐요.
pick|Pick a card.|카드를 한 장 골라 봐.
picture|He drew a nice picture.|그는 멋진 그림을 그렸어요.
pig|The pig is in the mud.|돼지가 진흙 속에 있어요.
pilot|The pilot flies the plane.|조종사가 비행기를 몰아요.
pink|She has a pink bag.|그녀는 분홍색 가방이 있어요.
pizza|We ordered a big pizza.|우리는 큰 피자를 주문했어요.
place|This is my favorite place.|여기는 내가 가장 좋아하는 장소예요.
plan|I have a plan for tomorrow.|나는 내일 계획이 있어요.
plastic|Don't throw plastic away here.|여기에 플라스틱을 버리지 마세요.
play|Let's play outside.|밖에서 놀자.
please|Please sit down.|앉아 주세요.
point|Please point to the door.|문을 가리켜 보세요.
police|The police helped the lost boy.|경찰이 길 잃은 소년을 도왔어요.
poor|The poor boy had no shoes.|그 가난한 소년은 신발이 없었어요.
potato|I like fried potatoes.|나는 감자튀김을 좋아해요.
power|The sun gives us power.|태양은 우리에게 힘을 줘요.
present|I got a nice present.|나는 멋진 선물을 받았어요.
pretty|The flower is pretty.|그 꽃은 예뻐요.
prince|The prince lives in a castle.|왕자는 성에 살아요.
print|Please print this page.|이 쪽을 인쇄해 주세요.
problem|I have a problem.|나한테 문제가 있어요.
program|I like this TV program.|나는 이 텔레비전 프로그램이 좋아요.
project|We did a class project.|우리는 학급 과제를 했어요.
puppy|The puppy is so cute.|그 강아지는 너무 귀여워요.
push|Push the door.|문을 미세요.
put|Put the book on the table.|책을 탁자 위에 놓으세요.
queen|The queen wears a crown.|여왕은 왕관을 써요.
question|I have a question.|질문이 있어요.
quick|Be quick!|서둘러!
quiet|Please be quiet.|조용히 해 주세요.
quiz|We had a quiz today.|오늘 퀴즈를 봤어요.
rabbit|The rabbit eats carrots.|토끼는 당근을 먹어요.
race|He won the race.|그는 경주에서 이겼어요.
radio|Grandpa listens to the radio.|할아버지는 라디오를 들으세요.
rain|I like the sound of rain.|나는 빗소리가 좋아요.
read|I read a book every night.|나는 매일 밤 책을 읽어요.
ready|Are you ready?|준비됐니?
recreation|We have recreation time after lunch.|점심 후에는 오락 시간이 있어요.
red|The apple is red.|사과는 빨간색이에요.
remember|I remember your name.|나는 네 이름을 기억해.
restaurant|We ate at a Korean restaurant.|우리는 한국 식당에서 먹었어요.
restroom|Where is the restroom?|화장실이 어디예요?
return|Please return the book tomorrow.|그 책을 내일 돌려주세요.
ribbon|She tied a ribbon in her hair.|그녀는 머리에 리본을 묶었어요.
rich|The rich man has a big house.|그 부유한 남자는 큰 집이 있어요.
right|Turn right at the shop.|가게에서 오른쪽으로 도세요.
ring|She wears a gold ring.|그녀는 금반지를 끼고 있어요.
river|The river is long.|그 강은 길어요.
road|The road is wide.|그 도로는 넓어요.
robot|The robot can dance.|그 로봇은 춤을 출 수 있어요.
rock|The rock is heavy.|그 바위는 무거워요.
room|My room is small.|내 방은 작아요.
rose|She gave me a red rose.|그녀는 나에게 빨간 장미를 주었어요.
run|I run in the morning.|나는 아침에 달려요.
sad|I feel sad today.|나는 오늘 슬퍼요.
safe|The park is safe.|그 공원은 안전해요.
salad|I eat salad for lunch.|나는 점심으로 샐러드를 먹어요.
sale|The shoes are on sale.|그 신발은 할인 중이에요.
salt|Add a little salt.|소금을 조금 넣으세요.
same|We have the same bag.|우리는 같은 가방을 가지고 있어요.
sand|The kids play in the sand.|아이들이 모래에서 놀아요.
sandwich|I made a sandwich.|나는 샌드위치를 만들었어요.
save|Firefighters save people.|소방관은 사람들을 구해요.
say|Say hello to your teacher.|선생님께 인사드려라.
school|I go to school by bus.|나는 버스로 학교에 가요.
science|Science is fun.|과학은 재미있어요.
scissors|Use scissors to cut the paper.|종이를 자를 때는 가위를 쓰세요.
score|What is the score?|점수가 몇 대 몇이에요?
sea|The sea is blue.|바다는 파래요.
season|Summer is my favorite season.|여름은 내가 가장 좋아하는 계절이에요.
second|I am the second in line.|나는 줄에서 두 번째예요.
see|I see a bird.|새가 보여요.
sell|They sell fresh fruit.|그들은 신선한 과일을 팔아요.
send|I will send you a letter.|너에게 편지를 보낼게.
service|The service was great.|서비스가 아주 좋았어요.
set|Set the table, please.|상을 차려 주세요.
seven|There are seven days in a week.|일주일은 칠 일이에요.
she|She is my sister.|그녀는 내 언니예요.
ship|The ship sails to Jeju.|그 배는 제주로 가요.
shirt|He wears a white shirt.|그는 하얀 셔츠를 입고 있어요.
shoe|I need new shoes.|나는 새 신발이 필요해요.
shop|The shop opens at ten.|그 가게는 열 시에 열어요.
short|My hair is short.|내 머리는 짧아요.
should|You should brush your teeth.|너는 이를 닦아야 해.
show|Show me your picture.|네 그림을 보여 줘.
shy|The shy girl didn't speak.|수줍은 소녀는 말을 하지 않았어요.
sick|I am sick today.|나는 오늘 아파요.
side|Sit by my side.|내 옆에 앉아.
sing|Let's sing a song.|노래를 부르자.
sister|My sister is ten years old.|우리 언니는 열 살이에요.
sit|Please sit here.|여기에 앉으세요.
six|I get up at six.|나는 여섯 시에 일어나요.
size|What size do you wear?|몇 사이즈를 입으세요?
skate|I like to skate in winter.|나는 겨울에 스케이트 타는 걸 좋아해요.
ski|We ski on the snow.|우리는 눈 위에서 스키를 타요.
skin|Her skin is soft.|그녀의 피부는 부드러워요.
skirt|She wears a long skirt.|그녀는 긴 치마를 입고 있어요.
sky|The sky is full of stars.|하늘에 별이 가득해요.
sleep|I sleep eight hours.|나는 여덟 시간을 자요.
slow|The turtle is slow.|거북이는 느려요.
small|The mouse is small.|쥐는 작아요.
smell|I can smell cookies.|쿠키 냄새가 나요.
smile|Please smile for the picture.|사진을 찍으니 웃어 주세요.
snow|It will snow tomorrow.|내일 눈이 올 거예요.
so|I was tired, so I went to bed.|나는 피곤해서 잠자리에 들었어요.
soccer|We play soccer after school.|우리는 방과 후에 축구를 해요.
sock|I lost one sock.|나는 양말 한 짝을 잃어버렸어요.
soft|The pillow is soft.|베개가 부드러워요.
software|This software is free.|이 소프트웨어는 무료예요.
some|I want some water.|나는 물을 조금 마시고 싶어요.
son|They have one son.|그들에게는 아들이 하나 있어요.
song|She sang a happy song.|그녀는 즐거운 노래를 불렀어요.
sorry|I am sorry.|미안해요.
sound|I hear a strange sound.|이상한 소리가 들려요.
soup|The soup is hot.|수프가 뜨거워요.
south|Birds fly south in winter.|새들은 겨울에 남쪽으로 날아가요.
space|The astronaut is in space.|우주비행사는 우주에 있어요.
spaghetti|I like spaghetti.|나는 스파게티를 좋아해요.
speak|Can you speak English?|영어를 말할 수 있니?
speed|The car has a high speed.|그 차는 속도가 빨라요.
spoon|Use a spoon for the soup.|수프는 숟가락으로 드세요.
sport|My favorite sport is tennis.|내가 가장 좋아하는 스포츠는 테니스예요.
spring|Flowers bloom in spring.|꽃은 봄에 피어요.
staff|The staff is friendly.|직원들이 친절해요.
stand|Please stand up.|일어서 주세요.
star|I see a bright star.|밝은 별이 보여요.
start|Let's start the game.|게임을 시작하자.
stay|Please stay here.|여기에 머물러 주세요.
steak|I had a steak for dinner.|나는 저녁으로 스테이크를 먹었어요.
stone|He threw a stone into the lake.|그는 호수에 돌을 던졌어요.
stop|Stop at the red light.|빨간불에서 멈추세요.
store|I went to the store.|나는 가게에 갔어요.
story|Tell me a story.|이야기 하나 해 줘.
street|The street is busy.|그 거리는 붐벼요.
strong|He is strong.|그는 힘이 세요.
study|I study English every day.|나는 매일 영어를 공부해요.
style|I like your style.|나는 네 스타일이 마음에 들어.
subway|I take the subway to school.|나는 지하철을 타고 학교에 가요.
sugar|Don't eat too much sugar.|설탕을 너무 많이 먹지 마세요.
summer|It is hot in summer.|여름에는 더워요.
sun|The sun is bright.|태양이 밝아요.
sure|I am sure he will win.|나는 그가 이길 거라고 확신해요.
swim|Fish swim in the sea.|물고기는 바다에서 헤엄쳐요.
table|Put the plates on the table.|접시를 탁자 위에 놓으세요.
tail|The dog wagged its tail.|개가 꼬리를 흔들었어요.
take|Take an umbrella with you.|우산을 가져가렴.
talk|Let's talk about the trip.|여행에 대해 이야기하자.
tall|My father is tall.|우리 아빠는 키가 커요.
tape|I need tape to fix the paper.|종이를 붙이려면 테이프가 필요해요.
taste|Taste the soup.|수프를 맛보세요.
taxi|We took a taxi.|우리는 택시를 탔어요.
teach|My mom teaches English.|우리 엄마는 영어를 가르치세요.
team|Our team won the game.|우리 팀이 경기에서 이겼어요.
telephone|The telephone is ringing.|전화가 울리고 있어요.
television|We watch television at night.|우리는 밤에 텔레비전을 봐요.
tell|Tell me your name.|네 이름을 말해 줘.
ten|I have ten fingers.|나는 손가락이 열 개 있어요.
tennis|They play tennis on Sunday.|그들은 일요일에 테니스를 쳐요.
tent|We slept in a tent.|우리는 텐트에서 잤어요.
test|I have a math test today.|나는 오늘 수학 시험이 있어요.
textbook|Open your textbook.|교과서를 펴세요.
than|He is taller than me.|그는 나보다 키가 커요.
thank|Thank you for the gift.|선물 고마워요.
that|What is that?|저건 뭐예요?
the|The sun is hot.|태양은 뜨거워요.
there|The book is over there.|책은 저기에 있어요.
they|They are my friends.|그들은 내 친구예요.
thing|What is this thing?|이게 무슨 물건이야?
think|I think it is a good idea.|나는 그게 좋은 생각이라고 생각해요.
third|He came in third.|그는 3등으로 들어왔어요.
thirst|He drank water for his thirst.|그는 목마름을 풀려고 물을 마셨어요.
thirteen|My sister is thirteen.|우리 언니는 열세 살이에요.
thirty|There are thirty students in my class.|우리 반에는 학생이 서른 명 있어요.
this|This is my bag.|이것은 내 가방이에요.
three|I have three pens.|나는 펜이 세 자루 있어요.
ticket|I bought a movie ticket.|나는 영화표를 샀어요.
tiger|The tiger is strong.|호랑이는 힘이 세요.
time|What time is it?|지금 몇 시예요?
tire|The bike has a flat tire.|자전거 타이어에 바람이 빠졌어요.
to|I walk to school.|나는 학교까지 걸어가요.
today|Today is Monday.|오늘은 월요일이에요.
together|Let's go together.|같이 가자.
tomato|I like tomato soup.|나는 토마토 수프를 좋아해요.
tomorrow|See you tomorrow.|내일 봐요.
tonight|I will read a book tonight.|나는 오늘 밤 책을 읽을 거예요.
too|I like it too.|나도 그게 좋아요.
tooth|I lost a tooth.|나는 이가 하나 빠졌어요.
top|The cat is on top of the box.|고양이가 상자 꼭대기에 있어요.
touch|Don't touch the stove.|난로를 만지지 마세요.
town|My town is small.|우리 마을은 작아요.
toy|He plays with a toy car.|그는 장난감 자동차를 가지고 놀아요.
track|They run on the track.|그들은 트랙에서 달려요.
train|The train is fast.|기차는 빨라요.
travel|I want to travel to Japan.|나는 일본으로 여행 가고 싶어요.
tree|The tree is tall.|그 나무는 키가 커요.
trip|We went on a trip to the sea.|우리는 바다로 여행을 갔어요.
truck|A big truck passed by.|큰 트럭이 지나갔어요.
true|The story is true.|그 이야기는 사실이에요.
try|Try again.|다시 해 봐.
turn|Turn left here.|여기서 왼쪽으로 도세요.
twelve|It is twelve o'clock.|열두 시예요.
twenty|I have twenty stickers.|나는 스티커가 스무 장 있어요.
twenty-first|Today is the twenty-first of May.|오늘은 5월 21일이에요.
twenty-second|My birthday is on the twenty-second.|내 생일은 22일이에요.
twenty-third|She was born on the twenty-third.|그녀는 23일에 태어났어요.
twice|I brush my teeth twice a day.|나는 하루에 두 번 이를 닦아요.
two|I have two cats.|나는 고양이가 두 마리 있어요.
type|What type of music do you like?|어떤 유형의 음악을 좋아하세요?
ugly|The monster is ugly.|그 괴물은 못생겼어요.
umbrella|Take your umbrella.|우산을 가져가렴.
uncle|My uncle is a pilot.|우리 삼촌은 조종사예요.
under|The cat is under the table.|고양이가 탁자 아래에 있어요.
understand|I understand the story.|나는 그 이야기를 이해해요.
up|Stand up.|일어서세요.
use|Can I use your pen?|네 펜을 써도 될까?
vegetable|Eat your vegetables.|채소를 먹어라.
very|The cake is very sweet.|그 케이크는 아주 달아요.
video|We watched a funny video.|우리는 웃긴 영상을 봤어요.
violin|She plays the violin.|그녀는 바이올린을 켜요.
visit|I will visit my grandma.|나는 할머니를 찾아뵐 거예요.
voice|She has a sweet voice.|그녀는 목소리가 고와요.
wait|Wait here, please.|여기서 기다려 주세요.
wake|Wake up. It's late.|일어나. 늦었어.
walk|I walk to school.|나는 걸어서 학교에 가요.
wall|There is a picture on the wall.|벽에 그림이 걸려 있어요.
want|I want some water.|나는 물을 마시고 싶어요.
war|War is sad.|전쟁은 슬퍼요.
warm|The room is warm.|방이 따뜻해요.
wash|Wash your hands.|손을 씻으세요.
watch|Watch the bird.|새를 지켜보세요.
water|Drink some water.|물을 마시세요.
watermelon|I love watermelon in summer.|나는 여름에 수박을 아주 좋아해요.
way|Which way is the library?|도서관은 어느 쪽이에요?
we|We are friends.|우리는 친구예요.
wear|I wear a hat.|나는 모자를 써요.
weather|The weather is nice.|날씨가 좋아요.
website|I visited the school website.|나는 학교 웹사이트에 들어갔어요.
wedding|We went to a wedding.|우리는 결혼식에 갔어요.
week|There are seven days in a week.|일주일은 칠 일이에요.
weekend|I play with friends on the weekend.|나는 주말에 친구들과 놀아요.
weight|What is your weight?|네 몸무게는 얼마니?
welcome|Welcome to my house.|우리 집에 온 걸 환영해요.
well|She sings well.|그녀는 노래를 잘해요.
west|The sun sets in the west.|해는 서쪽에서 져요.
wet|My shoes are wet.|내 신발이 젖었어요.
what|What is this?|이게 뭐예요?
when|When is your birthday?|네 생일은 언제니?
where|Where do you live?|너는 어디에 사니?
white|Snow is white.|눈은 하얘요.
who|Who is that boy?|저 소년은 누구예요?
why|Why are you sad?|왜 슬퍼하니?
wife|His wife is a nurse.|그의 아내는 간호사예요.
will|I will help you.|내가 너를 도와줄게.
win|I want to win the game.|나는 게임에서 이기고 싶어요.
wind|The wind is strong.|바람이 세요.
window|Open the window.|창문을 여세요.
wine|Grapes are used to make wine.|포도로 포도주를 만들어요.
winter|It is cold in winter.|겨울에는 추워요.
wish|I wish you good luck.|행운을 빌어요.
with|I go to school with my friend.|나는 친구와 함께 학교에 가요.
woman|The woman is a doctor.|그 여자는 의사예요.
wood|The table is made of wood.|그 탁자는 나무로 만들어졌어요.
word|I know this word.|나는 이 단어를 알아요.
work|My mom works at a bank.|우리 엄마는 은행에서 일해요.
world|The world is big.|세상은 넓어요.
worry|Don't worry.|걱정하지 마.
write|Write your name here.|여기에 이름을 쓰세요.
wrong|That answer is wrong.|그 답은 틀렸어요.
year|There are twelve months in a year.|일 년은 열두 달이에요.
yellow|The banana is yellow.|바나나는 노란색이에요.
yes|Yes, I can.|네, 할 수 있어요.
yesterday|I went to the park yesterday.|나는 어제 공원에 갔어요.
you|You are my friend.|너는 내 친구야.
young|The young boy is playing.|어린 소년이 놀고 있어요.
zoo|We saw a lion at the zoo.|우리는 동물원에서 사자를 봤어요.
answer|Please answer the question.|질문에 대답해 주세요.
`;

// 보카헌터 examples live in the private, git-ignored src/words-vh.ts (absent in public builds)
const vhModule = import.meta.glob<{ RAW_VH_EX?: string }>('./words-vh.ts', { eager: true });
const RAW_VH_EX = Object.values(vhModule)[0]?.RAW_VH_EX ?? '';

type Ex = { en: string; ko: string };
const maps: Partial<Record<Level, Map<string, Ex>>> = {};
const parse = (raw: string) => {
  const m = new Map<string, Ex>();
  for (const l of raw.split(/\r?\n/)) {
    const [w, en, ko] = l.split("|");
    if (w && en && ko) m.set(w, { en, ko });
  }
  return m;
};
/** example sentence for a word of the given level (elementary and Harry Potter only; others have none) */
export function exampleFor(word: string, level: Level): Ex | undefined {
  const raw = level === 'el' ? RAW_EX : level === 'hp' ? RAW_HP_EX : level === 'hp2' ? RAW_HP2_EX : level === 'wk1' ? RAW_WK1_EX : level === 'vh' ? RAW_VH_EX : '';
  if (!raw) return undefined;
  return (maps[level] ??= parse(raw)).get(word);
}
export const hasExamples = (level: Level) => level === 'el' || level === 'hp' || level === 'hp2' || level === 'wk1' || (level === 'vh' && !!RAW_VH_EX);
