"use strict";
// "Learn English With TV Series" kanali: video|nomi|daraja
const TV = Object.entries({
people: `P26AE7NLx4Q|Tom Holland: Why He Deleted Instagram|B1
4zeU2wXfkX4|Tom Holland: A Funny Story|B1
Ih7MQa5-yTs|Emma Watson: How She Became Hermione|B1
s-JbRn81HR4|Zendaya: Real or A.I.?|B1
6nsDX45hcC8|Taylor Swift: How She Met Her Husband|B1
lr_47lONuE8|Shakira: Interview|A2
rTnbppxiHxc|Priyanka Chopra: Podcast|B1
Spc-20d68RI|Anitta: Podcast|A2
ZOcJz0NLIfA|Dua Lipa|B1
PsPB_mnGK8s|Ariana Grande|B1
M5RFT4IeiY8|Ed Sheeran: A Funny Story|B1
oNcpIQT41Rs|Rihanna|B1
yjtPpdBFejY|Michael Jackson|B1
GpbAKWZiThw|Sabrina Carpenter: Espresso|B1
D1iGbI47D4I|Jennie (Blackpink) and Food|A2
9ek6jm1AMFM|How Lisa (Blackpink) Learned English|A2
8BfL3wzzyoc|Blackpink|A2
wrFIrqeWGcU|Stray Kids|A2
2VW4jNOVwtA|Jungkook (BTS): His English|A2
pXCLgLs-ZdQ|MrBeast: 7 Days on an Island|A2
JCY1P0s7Xic|Bill Gates: Interview|B2
L87PAAejHPs|Elon Musk and Joe Rogan|B2
HXXKneGC7ZE|Barack Obama|B2
dDw4qq-Kgd0|Brad Pitt: Formula 1|B1
4QtPtFnmpvY|The Friends Actors: Funny Stories|B1
NMujsEzXjtA|The Friends Actors|B1
MRD0pEWzT4c|The English of 5 Celebrities|B2
nT6Be1Bqfoc|Podcast: When I Was Younger|B1`,
film: `q8tCETQ89X8|Pirates of the Caribbean: Jack and Elizabeth|B1
UUAENx1NANg|Pirates of the Caribbean|B1
pPt-u983hPU|Avengers: Endgame|B1
5dALDQ4vYdc|Iron Man: Tony Stark|B1
oFUjih69vcI|Spider-Man Meets Tony Stark|B1
YMjRwF8FPSg|Home Alone: Kevin Defends His House|A2
_WTEzSLs3LU|Home Alone: Saving Christmas|A2
WXtUJeitH-E|The Devil Wears Prada: Harry Potter Manuscript|B2
OuTtIzGhUDY|The Devil Wears Prada: Meryl Streep|B2
sbAns1wSxkk|The Devil Wears Prada: First Day at Work|B1
PMTlHfW3jI0|Cast Away: Tom Hanks|A2
pKoH9GkEKxQ|The Pursuit of Happyness: Will Smith|B1
Ejb9b0veUPA|Avatar|B1
GWbCaTDDouE|Narnia: Aslan's Sacrifice|B1
BJ2VqM1V_hQ|The Chronicles of Narnia|B1
wSgwNecMX_4|Little Women: Emma Watson|B2
G_Mm2Elf8ik|Notting Hill: Julia Roberts|B1
tuQv00PPSeA|Pride and Prejudice|B2
znO5Jjf4D78|Twilight: Bella Meets Edward|B1
b6J9f62Dpik|Twilight: The Cullen Family|B1
xIS2JcvekeQ|Alice in Wonderland|B1
3atH6jkZsr4|The Princess Diaries|B1
gn0X9ZNfHNI|The Princess Diaries: Fancy Dinner|B1
lwK3ZgmuGVU|Cinderella Meets the Prince|A2
cHWHY-JpAHw|Cinderella|A2
2uYHIfVOcvE|Now You See Me|B2
wAMZAKi4Ws0|Project Hail Mary: Ryan Gosling|B2`,
series: `FtEeC2tpHwc|Emily in Paris: Emily Meets Alfie|B1
NLH-44UO7K8|Emily in Paris: Emily Meets Gabriel|B1
UqobITwaxjk|Emily in Paris|B1
WPcFivlifno|Wednesday: Fighting Bianca|B1
BNH9n5Qdi9A|Wednesday and Lady Gaga|B1
K0ddpZQxOZs|Stranger Things|B1
UhApfKaQdeA|Suits: The First Episode|B2
K0PtX2BiowA|Suits: Louis Wants to Be Harvey|B2
YZcjgKjVyXk|Suits|B2
CKTPXv9XCeA|Modern Family: Gloria|B1
u1_wiEjDotA|Anne with an E: Anne Confronts Billy|B1
4rX4sH8PMFc|Anne with an E|B1
PSUVocY5Zd8|Bridgerton: Benedict Meets Sophie|B2
cQHkFnBZQhM|Young Sherlock|B2
xNFUS44W3eg|Peaky Blinders: Tommy Returns|B2
CCC-3sEyQcM|Breaking Bad: Walter Meets Saul|B2
iByVKDN-Hck|One Piece|B1
ET0tZNFcpmk|The Morning Show: Jennifer Aniston|B2
dsN6FiF9ncI|Jennifer Aniston: The Morning Show|B2`,
cartoon: `wXnez697fBg|Finding Nemo: Dory Speaks Whale|A2
WBDX7RJJkYc|The Lion King: Rafiki and Simba|A2
fSMZ_fDkcqo|The Lion King: Simba and Mufasa|A2
SmNSAun4ZDk|The Lion King: Simba and Nala|A2
wZjGV_VwIt4|Frozen: Elsa's Power|A2
oZXiFpqxTuw|Tangled: Rapunzel's Birthday Wish|A2
QvlVYfz77hc|Tangled: Rapunzel Visits the Tavern|A2
VXAexaaaUdE|Tangled: Mood Swings|A2
Ql1uaURIq_Q|Shrek: The Fairy Godmother|A2
B6O50rwHkX0|Shrek|A2
S0kfnpgY-Gs|Toy Story: Meet LilyPad|A2
UWKcA7h1blI|Toy Story: Woody Meets Buzz|A2
yM2chwCaeoI|Despicable Me: Meet Gru Jr.|A2
Rf921oXN7e4|Despicable Me: The Fairy Princess|A2
ULwzy4Y2qk8|Despicable Me|A2
r_vbkAnwXm8|Madagascar: "You Didn't See Anything"|A2
MHOEmXwr41o|Madagascar: King Julien|A2
cogBf_uTQ9o|Ice Age: Meet the Possums|A2
Md41MGtwjfo|Ice Age|A2
rc-RNUgQpEk|Luca's Family|A2
Ruy5jsEQrVA|Luca|A2
uziY3iDy71U|Up: Russell Meets Kevin|A2
wppNtDrquVc|Up: The Adventure Is Out There|A2
wGJys14NI3k|Coco: Another World|A2
jtGO8B6ONz4|Moana 2|A2
cpp22-kDtp0|Brave|B1
DB3-s5oJFo8|Elemental|A2
DiWrdCte7fw|Encanto: Mirabel Sees the Future|A2
C999VNQ3K8M|Inside Out: Anxiety Takes Over|B1
u0WX5gxSU0o|Inside Out: Riley Becomes a Teenager|B1
fvVY1XDKhZk|Inside Out: The Five Emotions|A2
9Lfw55X1GMM|Ratatouille: Remy's Family|B1
CmfuAde-_bo|Ratatouille: Linguini Meets Colette|B1
8WRjQAKUlio|Ratatouille: Remy Meets Linguini|B1
aU58RGC4IKw|Zootopia: Judy Meets Nick|B1
Y_3NSJqSfBc|Zootopia 2: Gary De'Snake|B1
pOWZp3X_1aU|Zootopia 2|B1
oqrPZN-edPU|Kung Fu Panda: Po Meets His Dad|A2
wLEH8thqQZ8|Kung Fu Panda: Training Time|A2
dIbLuZo5QzM|The Incredibles: No Capes!|B1
5bPnTi7Pu0E|Monsters, Inc.|B1
u6wDxUMjeeU|Super Mario: Princess Peach|A2
vig6oemGUBY|Hotel Transylvania|A2
PLlpLgP1JD0|Soul: Following Your Dream|B1
-mWh43lOGUc|Soul: Stuck in a Cat's Body|B1
QQh-IMGONaY|SpongeBob: The Secret Recipe|A2
VR-Iiv5DkFM|SpongeBob and Squidward|A2
ScimAxdSfR0|The Simpsons: Homer Meets Marge|B1
OXeWVcFPwzg|Miraculous: Ladybug and Cat Noir|A2
LTVpg8aX_0Q|A Bug's Life|A2
5gd6UB38Sgs|Rango: Johnny Depp|B1
GXKORIHWjX0|Elio|A2`
}).flatMap(([group, t]) => t.split("\n").map(l => { const [id, title, level] = l.split("|"); return { id, title, level, group }; }));
const TV_GROUPS = { people: "Mashhur insonlar", film: "Filmlar", series: "Seriallar", cartoon: "Multfilmlar" };
