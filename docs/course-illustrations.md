# Illustrated learning cards

All 30 days have illustrated learning cards. The current deck shows art on 1,265 of 1,500 cards, with 39 to 47 illustrated cards per day. Some pictures recur where the examples share a meaning or setting. A picture is a cue for one use. It stays in place when the learner changes a verb form. A person, number or tense in another form can differ from the picture.

Learning cards, lookup cards and all assessment prompts use the same illustration for each course ID, including during feedback. Standalone notes stay image-free. The image represents the learning card and may illustrate a different sense from a particular test sentence. Art is decorative, with the word, definitions, examples and audio still available if a file fails. A missing mapping leaves the original layout intact. No AI service runs in the app.

## Choosing and maintaining a cue

Check the teaching sense and the visible example, including the initial verb form. Keep words text-only where a picture is ambiguous or distracting. For example *partido* shows the match from the example. *Medio* in *clase media* has no half-object illustration. Weekdays count from Monday and month numbers count from January. Their calendar shows the position out of seven or twelve.

[The renderer](../lemmas/study-art.js) combines the [Day 1 set](day-one-illustrations.md) with [the remaining mappings](../lemmas/study-art-data.js). Each key is a full course ID with the shared `corpes:` prefix omitted. Use a standalone image name or an array containing sheet number, zero-based cell index and optional calendar text. Sheet numbers identify files, independent of the current deck order. A sheet contains four rows of four 256-pixel cells in reading order. Some cells are intentionally unused. Keep transparent padding on every side.

The [local assets](../lemmas/illustrations/) include 39 standalone WebPs and 61 sheets. The original [llevar prompt](../illustration-preview/prompts.md) supplied carry.webp. Each card requests the asset it needs, with the same sheet reused across nearby cards. The production static build includes the lemmas directory.

## Review

Run `npm run dev` and open [the sample lesson](http://127.0.0.1:5173/lemmas/?preview=illustrations&day=21&batch=3). Use the day and batch selectors to change starting points. Each starting point resumes its own sample progress for this tab. Reset sample clears only that sample. The sample skips account sync. Normal lessons use the usual progress storage.

- Try Day 17 batch 4 for *enero*, Day 17 batch 5 for *responsabilidad* and Day 30 batch 5 for the end of the deck. Start recall after ten words and check that each illustrated word keeps its image through feedback.
- Run `node --test tests/lemma-study-card.test.js` for ID, batch, asset and sample coverage. The [browser check](http://127.0.0.1:5173/tests/browser/study-art.html) mounts the illustrated overviews at four widths and reports image decoding, overflow, headword wrapping and reference-card and quiz checks. The check loads all the art.
- Review the actual art against the examples when changing either. Automated layout checks cannot judge the teaching sense.

## Built-in imagegen prompts

Each transparent sprite sheet used the shared prompt followed by its four row descriptions. Art was packed into uniform square cells and exported as WebP at quality 84. The mapping file determines which illustrations appear.

A production-ready SQUARE 4 by 4 transparent sprite atlas for a Spanish study app. EXACTLY FOUR ROWS OF FOUR small editorial gouache illustrations, equally spaced on a strict invisible square grid. Each cell is 25% by 25% of canvas. Each subject fits entirely inside its cell with generous transparent gaps on all sides. No dividers, no panels, no words, no labels, no numbers except requested numerals. Each sprite is a complete compact isolated vignette, warm matte gouache, dry brush texture, bold simple silhouettes, deep petrol teal, ochre, terracotta, sage, cream, no outlines. Recurrent adult woman has black bob and ochre sweater, adult man curly hair and teal shirt, friends coral tops. Clear readable gestures. Read left to right.

### [Sheet 52](../lemmas/illustrations/sheets/52.webp)

Row 1: woman raising hand knowing answer; gold first place medal with numeral 1; two identical teal books side by side; sun shining above hills. Row 2: woman pointing to her own chest; hand owing coins to another hand; brand new book with sparkles; crowd of walking people. Row 3: woman arriving at station under clock; cut pizza wedge beside remaining pizza; green country on small folded map; huge tree next to tiny tree. Row 4: hand leaving key on small table; sprouting tree in cupped hands; one standing adult person; woman following winding footpath.

### [Sheet 54](../lemmas/illustrations/sheets/54.webp)

Row 1: large ochre numeral 2; large teal numeral 3; large red numeral 4; large teal numeral 5. Row 2: large ochre numeral 6; large teal numeral 7; large orange numeral 8; large teal numeral 9. Row 3: large numeral 10; large numeral 100; large numeral 1000; large numeral 1000000. Row 4: ten calendar pages stacked; tall sand timer on ancient scroll; blank ivory calendar page with red header and two rings NO numbers; row of seven blank cream day boxes in horizontal teal planner.

### [Sheet 64](../lemmas/illustrations/sheets/64.webp)

Row 1: desk worker with analog clock at three; couple outside their tidy home; people walking separate diverging paths; woman putting coat on after lunch. Row 2: two female friends hugging; student with hourglass; runner next to clock showing just before three; woman thumbs up holding project proposal. Row 3: Spain sports team with flag; social worker helping elderly man; outline of state of Texas; woman holding her own little house. Row 4: book with gold star; public library building; two politicians debating; worker at desk drinking water.

### [Sheet 81](../lemmas/illustrations/sheets/81.webp)

Row 1: woman discovering key under book; hands setting plates on table; two friends meeting waving hello; adult woman portrait. Row 2: last person highlighted coral at back of queue; serene face eyes closed; globe of earth; pocket watch. Row 3: woman thinking hand on chin; painted teal circle; older sister beside younger sister; woman walking towards home. Row 4: hand writing beautiful cursive loops; man working at desk; woman walking out open door; smiling woman thumbs up.

### [Sheet 89](../lemmas/illustrations/sheets/89.webp)

Row 1: watch with finger pointing to present instant; endless circular loop arrow; three apples shrinking to one left to right; red prohibition sign over car. Row 2: one apple growing into three left to right; several differently colored pencils; sleepy student yawning over books at dawn; empty basket. Row 3: one small speech balloon containing hola; several branching paths; paper with verified check seal; hand pointing at middle distance box. Row 4: tiny person waving far away across landscape; main golden star larger than small surrounding teal stars; checklist of requirements; bullseye and flag.

### [Sheet 118](../lemmas/illustrations/sheets/118.webp)

Row 1: woman sightseeing with city map; woman telling story to listeners; young boy in teal overalls; map pin on ground. Row 2: domed government building; man reclining taking break; woman making phone call; woman shivering wrapped in scarf. Row 3: hourglass; detective magnifying glass over dossier; open palm hand; hand drawing flower with pencil. Row 4: group of three friends; visibly empty open box; father with son; man looking at unfolded map.

### [Sheet 143](../lemmas/illustrations/sheets/143.webp)

Row 1: Madrid rooftops with Spanish flag; doorman welcoming guest through door; bright ochre exclamation point; pen drawing dark dot. Row 2: antique scroll and old ruins; small desk calendar with single marked day; father holding baby; woman presenting plan on easel. Row 3: man searching pockets for key; three interlocking gears; tangled ball of cord; woman waiting at bus stop. Row 4: elected president with sash at podium; Spanish city skyline; almost full glass of water; monthly desk calendar grid.

### [Sheet 175](../lemmas/illustrations/sheets/175.webp)

Row 1: nearly empty glass; political party rally with flags; three connected steps with arrow; silver medal numeral 2. Row 2: butterfly emerging from chrysalis; woman working from home on laptop; very tall man beside short adult; student opening schoolbook. Row 3: framed landscape painting; bank passbook with coins; teacher explaining puzzle on chalkboard; soccer team posing together. Row 4: night crescent moon stars; glass of water; finger pointing straight down at location pin; office headquarters.

### [Sheet 196](../lemmas/illustrations/sheets/196.webp)

Row 1: person overworked behind huge stack of papers; grassy opposite banks of river; highlighted example in book; weekly calendar with seven day columns. Row 2: single handpainted word in speech bubble; results scoreboard; news program on television; two finalists playing in tournament with trophy. Row 3: open space in school yard; man and woman pointing at themselves; diverse crowd of townspeople; adding document to stack with plus sign. Row 4: school principal behind desk; leader holding scepter; single data point highlighted on graph; population of city crowd and skyline.

### [Sheet 202](../lemmas/illustrations/sheets/202.webp)

Row 1: woman remembering calendar date in thought bubble; man considering a paper proposal; target dot exactly at center; three stacked ascending levels. Row 2: sad football player after loss; hands receiving envelope; tiny sapling beside tree; waiter carrying tray. Row 3: pencil and rolled up blueprint; arrow in bullseye; woman questioning a price tag; mother holding child. Row 4: glass of water beside ice cubes with arrow; single coral tulip among cream tulips; smiling family parents and children; red heart with pulse line.

### [Sheet 227](../lemmas/illustrations/sheets/227.webp)

Row 1: man rolling sleeves up at desk; very long unwound teal scarf; woman raising hand for help; seed sprout small tree sequence. Row 2: balanced justice scales; adult entering room through doorway; hand writing letter with envelope; full body standing man clothed. Row 3: woman displaying a flower drawing; tourist information booth with i sign; small ball clearly inside open box; woman with illuminated bulb above head. Row 4: two interlinked loops; coins with economic trend chart; single human eye; solar panel and sun.

### [Sheet 249](../lemmas/illustrations/sheets/249.webp)

Row 1: suited politician campaigning; arm pointing right toward open exit door; person exercising; checkered finish flag. Row 2: glowing lightbulb; empty bench; coral ball among matching teal cubes; blank name tag on shirt. Row 3: law book with scales; colorful numeral blocks; globe with multiple flags; winning soccer player raising trophy. Row 4: map with highlighted square zone; woman smiling heart above head; magnifier over fingerprints; hand locking door.

### [Sheet 278](../lemmas/illustrations/sheets/278.webp)

Row 1: pie chart with highlighted wedge; foot climbing a step; pencil revising plan on paper; outstretched helping hand. Row 2: solitary person sitting on hillside; profile head portrait; woman listening with headphones; boy kicking soccer ball. Row 3: man laughing to tears; narrow street with shops; packaged consumer product; closed teal door. Row 4: musical notes with guitar; woman on cinema screen; traveler choosing route on map; little Spanish village.

### [Sheet 306](../lemmas/illustrations/sheets/306.webp)

Row 1: profile face with vocal sound waves; flexed muscular arm; board game with dice; Spanish flag on pole. Row 2: woman seating child in chair; white flower on gravestone; hand receiving approved paper with green check; man carrying bag of trash to bin. Row 3: golden coin on scales; woman reading book; stopwatch; cat beneath table. Row 4: man stumbling to ground; two brothers arms around shoulders; tape measure; woman helping friend up.

### [Sheet 335](../lemmas/illustrations/sheets/335.webp)

Row 1: two farmers together with spades; water crops wood and sunshine; student attentively listening hand to ear; young adult man with daypack. Row 2: child leaning over curious about butterfly; aerial view marked area map; little architectural scale model; damaged houses after war with no people. Row 3: nearly empty pantry; captain in front of team; public institution with columns; trophy in front of globe. Row 4: boss giving order to worker; open door to sunlight; neighborhood local shops; clothing company storefront.

### [Sheet 338](../lemmas/illustrations/sheets/338.webp)

Row 1: small printed landscape snapshot; architect working on building model; university building graduation cap; shield with check mark. Row 2: glowing table lamp; man attempting jigsaw puzzle; coach bringing team together; person noticing red cross mistake on paper. Row 3: man using desktop computer; well dressed older gentleman; start line with runner poised; runner crossing finish ribbon. Row 4: woman serving plate of food; neighbors gathered around houses; man pointing down winding road; pinky promise hands.

### [Sheet 364](../lemmas/illustrations/sheets/364.webp)

Row 1: organization tree chart; ill woman with thermometer; hand posting rule sheet; school books with graduation cap. Row 2: winding country path; forked road with one route selected; paint palette with brushes; pedestrian stepping around pothole. Row 3: stone at bottom of fish tank; hiker at cliff edge; five teal dots and one red dot; theater masks and classical column. Row 4: factory conveyor belt; blank sheets of paper; coach directing team; film reel and clapperboard.

### [Sheet 367](../lemmas/illustrations/sheets/367.webp)

Row 1: mysterious human silhouette with question mark; calendar flipping with LEFT arrow; big right-facing next arrow; big left-facing previous arrow. Row 2: sparkling golden suitcase; leader on high dais speaking to people; two nearly matching cups one marked with star; rising staircase with checkmark. Row 3: European Union flag; executive desk and chair; location pin on central dot; two simple puzzle pieces fitting. Row 4: magnifying glass finding a knot; man turning away from unfinished project; tree showing four seasons; gold key beside lightbulb.

### [Sheet 391](../lemmas/illustrations/sheets/391.webp)

Row 1: connected network of nodes; rolled blueprint with pencil and ruler; three different butterflies; woman observing sky through telescope. Row 2: rotten apple; three ages of one person; two red hearts; writer at desk with manuscript. Row 3: running silhouette with speed lines; woman playing acoustic guitar; hand pulling door shut; police officer in uniform. Row 4: gold quality seal; rural fields farm cottage; hand paying restaurant bill; highlighter emphasizing line on paper.

### [Sheet 423](../lemmas/illustrations/sheets/423.webp)

Row 1: small sprouting green plant; banknotes and coins; straight horizontal painted teal line; man lifting brown box. Row 2: one remaining slice of cake; two houses very close together; laptop phone and circuit chip; government minister at lectern. Row 3: student raising hand in class; control panel with dials; price tag with euro symbol; climber struggling up steep hill. Row 4: bronze medal numeral 3; old fashioned weight scale; woman eating red apple; patient lying in hospital bed.

### [Sheet 445](../lemmas/illustrations/sheets/445.webp)

Row 1: classroom with teacher and students; handshake; paint color swatches; bare foot. Row 2: wooden table; stone pedestal base; short man beside tall friend; dollar bill. Row 3: science laboratory flask; man pulling chair closer; actor performing on stage; face closeup. Row 4: sunrise over mountains; teenage boy portrait; runners racing; woman covering ears against loud noise.

### [Sheet 479](../lemmas/illustrations/sheets/479.webp)

Row 1: woman walking downstairs; faded antique pocketwatch and old photo; woman briefing small team; detective lifting paper to reveal clue. Row 2: woman walking upstairs; closed padlock; open book with lightbulb; artist painting on easel. Row 3: newborn baby swaddled in blanket; woman running through green park; orange afternoon sun over hills; diverse group of friends. Row 4: black ink paint swatch; ear and musical notes; woman bringing book in outstretched hand; woman asleep on pillow.

### [Sheet 502](../lemmas/illustrations/sheets/502.webp)

Row 1: gentle breeze blowing leaves; buying loaf at bakery; school building; hand adding water to pot. Row 2: freshly published stack of books; travel suitcase tickets and passport; grand capital city skyline; sprinkling salt onto food. Row 3: two people with speech bubbles; building house with scaffolding; placing key into open box; person standing outside house. Row 4: doctor with stethoscope; large teal question mark; stone fountain with water; teacher pointing at graph.

### [Sheet 504](../lemmas/illustrations/sheets/504.webp)

Row 1: fictional storybook person emerging from open pages; woman relaxing in hammock; marked span on calendar; one team member in coral among teammates in teal. Row 2: old village from bygone era; two hands supporting person; two figurines; dramatic downward red market graph. Row 3: public ceremony presenting book; small historic ceramic object; tiny animal and green plant; trainees in class. Row 4: book cover with prominent wide heading band; collection of potted plants; laptop memory usage gauge; people founding a group handshake.

### [Sheet 529](../lemmas/illustrations/sheets/529.webp)

Row 1: white paint stroke on dark teal swatch; woman proposing plan to colleague; exam paper and pencil; child gazing into future horizon. Row 2: orange cut into two equal halves; speedometer rising; two people sharing bread; map pin and question mark. Row 3: businesswoman boss in office; announcer with megaphone; football player in uniform; cinema entrance popcorn. Row 4: technician repairing computer; lock on personal diary; closeup pair of eyes looking sideways; woman forgetting a name blank name tag.

### [Sheet 552](../lemmas/illustrations/sheets/552.webp)

Row 1: man sitting on chair; man pushing wooden table; golden lightning bolt; small sprout growing into tree. Row 2: wooden meter ruler; euro coin; newspaper article; hand lowering volume dial. Row 3: finger to lips quiet gesture; aged crumbling building; woman holding cardboard box; medicine and medical chart. Row 4: car stopped at red light; hand choosing a book from shelf; ballot inserted in ballot box; woman daydreaming of future city.

### [Sheet 581](../lemmas/illustrations/sheets/581.webp)

Row 1: directional signpost; teacher by chalkboard; sleeping face with dream cloud of home; woman reading at night by moonlight. Row 2: frightened face; practicing piano; hand delivering sealed envelope; bird flying from open cage. Row 3: row of audience applauding; theater with red curtains; two colleagues together at work; curved U-turn arrow. Row 4: realtor selling house handing key; smiling young adult; older friend giving advice to younger person; classical bank with coin.

### [Sheet 616](../lemmas/illustrations/sheets/616.webp)

Row 1: water pouring into glass; man struggling pushing heavy stone; magnifying glass inspecting chart; spring water emerging from rock. Row 2: chain of dominoes falling; patch of earth under boots; gold trophy; celebrating woman with arms raised. Row 3: paper covered with short lines of script; university student with backpack; ancient stone ruins; hospital building. Row 4: rising bar chart; hand dialing phone; committee around table; camera with lens.

### [Sheet 642](../lemmas/illustrations/sheets/642.webp)

Row 1: crane and unfinished building; access key card opening door; chess pieces on board; telephone handset. Row 2: open novel with ribbon; healthy food bowl; green potted plant; small storefront. Row 3: scientist using microscope; person conquering fear crossing rope bridge; calendar with circled day; chalk addition plus sign with counters. Row 4: human arm bent; coin stack growing leaves; friendly brown dog; head silhouette with memory photo.

### [Sheet 668](../lemmas/illustrations/sheets/668.webp)

Row 1: two repeat arrows in loop; open building entrance; woman walking in green park; woman wincing with painful shoulder. Row 2: person late running beside clock; woman setting box down; arrows pointing opposite directions; ball on top of box. Row 3: bright yellow sun; printed report with chart; letter emerging from envelope; empty student chair in classroom. Row 4: woman throwing red ball; construction worker hard hat; mouth smiling; celebrating with confetti.

### [Sheet 692](../lemmas/illustrations/sheets/692.webp)

Row 1: hands covering table with cloth; waiting room chairs; money in pay envelope; woman leading group of hikers. Row 2: empty theater stage under spotlight; red heart; steel structural framework; sacks of coffee beans at cargo ship. Row 3: wood bricks and building materials; sprinting cheetah; business meeting; blue sea waves. Row 4: made bed and pillow; elderly grandfather with glasses; turned corner book page; envelope flying away.

### [Sheet 697](../lemmas/illustrations/sheets/697.webp)

Row 1: election rally posters; citizens speaking at town hall; old city stone defensive walls; secondary school facade. Row 2: flag above full soccer stadium; sports club members; theater actors on stage; man regaining strength exercising. Row 3: leader standing in front of group; people joined in a circle; broad open landscape; two very similar cups. Row 4: financial chart coins; dial showing medium level; shop worker making sale; formal event with guests.

### [Sheet 726](../lemmas/illustrations/sheets/726.webp)

Row 1: overflowing cup; interior of cozy living room; television set; glass full to brim. Row 2: soccer ball; stack of newspapers; tiny distant house on horizon; three generations of family. Row 3: Spanish town square fountain; computer user silhouette avatar; hands protecting forest; mountains trees and river. Row 4: printed photograph of friends; completed puzzle; two opposing soccer players playing match; two hands holding one shared umbrella.

### [Sheet 751](../lemmas/illustrations/sheets/751.webp)

Row 1: phone message notification; colorful mobile app icons on phone; industrial factory; hands tearing paper. Row 2: straight arrow to target; matching pair of shoes; Mexican flag; choice between two different doors. Row 3: tax forms and coins; hand closeup patch of skin; red blood drop; newspaper and microphone. Row 4: map territory marked with dashed outline; hand jotting down address in notebook; romantic couple hand in hand; planner and meeting calendar.

### [Sheet 786](../lemmas/illustrations/sheets/786.webp)

Row 1: parliamentary chamber; woman singing musical notes; clipboard task and pencil; hand selecting tea over coffee. Row 2: passenger train passing hills; two hands fitting jigsaw pieces together; puzzle solved with light bulb; globe with internet cursor. Row 3: warning triangle held by adult; happy traveler on vacation; researcher at microscope; shop clerk helping customer. Row 4: hiker moving up trail; tourist visiting art museum; confirmed calendar with checkmark; rejected permit with red cross.

### [Sheet 818](../lemmas/illustrations/sheets/818.webp)

Row 1: hand lifting lid off pot; empty computer screen with fading silhouette; framed painting; tall apartment building. Row 2: shop sale tag; magnifier showing tiny detail of leaf; election candidate waving; plate of food. Row 3: four leaf clover; enormous elephant beside little mouse; curved arrow circling tree; hand retrieving letter from mailbox. Row 4: two balls colliding; hand inserting final jigsaw piece; birthday party balloons and cake; woman exercising with dumbbells.

### [Sheet 819](../lemmas/illustrations/sheets/819.webp)

Row 1: gust knocking hat off surprised man; person emerging from darkness; volunteer cleaning river; book critic reading with pen. Row 2: receipt with underlined total; rotten fruit beside fresh apple; expert presenting certificate; impossible triangular optical illusion. Row 3: assorted objects sorted into bins; empty tool rack with one tool missing; calendar flipping with RIGHT arrow; redecorating a room with paint roller. Row 4: golden numeral 4 on award ribbon; scientist contemplating formula on board; man interpreting old manuscript; constitutional scroll with official seal.

### [Sheet 851](../lemmas/illustrations/sheets/851.webp)

Row 1: woman looking worried; winding blue river; office assistant at phone and desk; signed document. Row 2: hotel building with suitcase; entering data on laptop; clock over calendar deadline; three faces with different expressions. Row 3: single puzzle piece; hand offering invitation card; runners competing; smiling husband showing wedding ring. Row 4: long paved road; destination flag on winding route; king with crown; thriving plant with green leaves.

### [Sheet 886](../lemmas/illustrations/sheets/886.webp)

Row 1: traditional bread loaf; friendly adult man offering bread; brand tag with simple star logo; coach picking a player from lineup. Row 2: hard wooden chair; civil servant behind a counter; sun moving across sky over fields; stack of newly printed identical magazines. Row 3: official signed statement; woman blowing dandelion seeds in a wish; person representing a group at podium; business agent on phone. Row 4: province highlighted on regional map; lawmaker seated in parliament; gauge at maximum; posted list of rules.

### [Sheet 888](../lemmas/illustrations/sheets/888.webp)

Row 1: small sample slice of bread beside loaf; cat hiding behind box; reporter with microphone and notebook; equal sign in teal. Row 2: two people arguing; cozy bedroom; forward arrow; glossy magazine. Row 3: chairs arranged in circle; neighborhood houses; compass needle pointing straight up; deep well with bucket. Row 4: museum with columns; customer with shopping bag; two friends laughing together; compass needle pointing straight down.

### [Sheet 911](../lemmas/illustrations/sheets/911.webp)

Row 1: judge in robe with gavel; finger locating building on map; hand putting key into drawer; person walking out exit. Row 2: eye and eyeglasses; empty ornate picture frame; wet tiled floor with puddle; handwritten list with bullets. Row 3: open door; scissors cutting cloth; United States flag; briefcase. Row 4: audience leaning forward with interest; dove carrying olive branch; shield protecting family; dark unlit room.

### [Sheet 948](../lemmas/illustrations/sheets/948.webp)

Row 1: office desk with computer; kitchen stove and cabinets; pure red gouache paint swatch; controlled speed dashboard dial. Row 2: two pins connected by long dotted path; yellow star; two linked light bulbs; neighbors waving across fence. Row 3: friendly dog; teal plus sign; person crossing zebra crossing; island palm tree surrounded by sea. Row 4: two people chatting; red cross on error sheet; sad face; face with thought bubble.

### [Sheet 985](../lemmas/illustrations/sheets/985.webp)

Row 1: peaceful procession carrying plain banners; school pupil with backpack; open literary books with quill; speaker giving speech at podium. Row 2: parent waking child in bed; cut of beef; telephone emitting sound waves; wallet with cash leaving. Row 3: kilometer road marker with numeral 1; surprised woman with gift; short pencil beside long pencil; woman crying tears of joy. Row 4: smiling woman; woman driving car; child measuring height against wall; hands caring for seedling.

### [Sheet 1022](../lemmas/illustrations/sheets/1022.webp)

Row 1: designer sketching with ruler; compact red car; Argentina flag; apartment housing complex. Row 2: architecture exhibition with model building; man shouting from window; church with bell tower; soccer ball in goal net. Row 3: hand contributing lightbulb; people putting pieces into shared puzzle; digital tablet; folded clothes and shirt. Row 4: brick wall; municipal town hall; joyful woman; mature leafy tree.

### [Sheet 1051](../lemmas/illustrations/sheets/1051.webp)

Row 1: hand waving hello; man holding up stop hand at entry; rising trend line; woman describing mountain landscape. Row 2: blue sky clouds; reporter interviewing man; open window; hammer and wrench. Row 3: parent putting jacket on child; serious face; woman singing; teacher teaching language class. Row 4: courthouse; flowing brown hair; coral headband; single raised index finger.

### [Sheet 1071](../lemmas/illustrations/sheets/1071.webp)

Row 1: rainbow phenomenon; merchant exchanging product for cash; book with bookmark as reference; percentage sign. Row 2: odd striped purple pear; man arriving at meeting table; short phrase lines in speech bubble; little house surrounded by hills. Row 3: confident upright pose arms folded; film producer with movie reel; gauge pointing to minimum; person holding empty wallet. Row 4: two gesturing people communicating; people raising plain flags in square; agency reception office; three phases of moon.

### [Sheet 1093](../lemmas/illustrations/sheets/1093.webp)

Row 1: small campfire; hands spreading out folded map; up arrow; assorted sports balls. Row 2: French flag; vinyl record; old photograph with memory bubble; stone. Row 3: blue vehicle; boundary barrier; pressure gauge; cracked ceramic cup. Row 4: identity card; hand holding house and key; signed contract; modern glass building.

### [Sheet 1123](../lemmas/illustrations/sheets/1123.webp)

Row 1: presenter explaining idea; ringed planet; woman walking around city sights; ballot voting. Row 2: human leg in shorts and shoe; pink awareness ribbon; breaking loaf of bread in half; sticky paper note. Row 3: scissors cutting paper; stemmed wineglass; hand signing contract; passenger boarding train. Row 4: smiling book recommendation thumbs up; video camera; calendar with red circled date; hands separating puzzle pieces.

### [Sheet 1154](../lemmas/illustrations/sheets/1154.webp)

Row 1: judge's gavel; bookmark marking chapter in book; man tasting bread; victor holding trophy. Row 2: clothed back of adult from behind; two people debating at lecterns; closed cardboard box; speaker with sound waves. Row 3: computer monitor; three similar balls of different sizes; plot of land; summer beach sun parasol. Row 4: man taking box away; woman gazing at mountain scenery; wine bottle with glass; calculator coins budget notebook.

### [Sheet 1204](../lemmas/illustrations/sheets/1204.webp)

Row 1: complex knot; metronome; profile with brain and thoughts; metal chain links. Row 2: restaurant storefront with plates; tree bending in wind; mirror reflecting ray of light; speedometer. Row 3: arranging books on shelf; parent caring for child; lawyer holding case file; outdoor festival lights tents. Row 4: chef tasting soup; magnifying glass; sapling sprouting from rock; warning sign with exclamation mark.

### [Sheet 1205](../lemmas/illustrations/sheets/1205.webp)

Row 1: perfect gold star with ribbon; promotional offer tag; thief running away with stolen bag; registration ledger and pen. Row 2: passenger fitting inside tiny car; perspective lines of road converging; league trophy with sports balls; adult man in foreground in front of group. Row 3: two adults agreeing thumbs up; elder sharing family recipe with young adult; woman joyfully hugging world globe; odd upside down teacup. Row 4: specialist doctor in white coat; closing wallet to limit spending; smooth surface of wooden tabletop; owner walking pet dog.

### [Sheet 1240](../lemmas/illustrations/sheets/1240.webp)

Row 1: thermometer; man positioning table; performer on stage; arrow pointing LEFT. Row 2: poet writing with quill; celebrity waving to cameras; water filling glass; gold bars. Row 3: hand hiding key beneath flowerpot; smiling mouth; software installing on laptop progress bar; machine operator. Row 4: plug with spark; woman drinking water; vintage radio; rescuing kitten.

### [Sheet 1247](../lemmas/illustrations/sheets/1247.webp)

Row 1: expedition flag on mountain peak; runner ahead of others; UK flag; worried planner looking forward with spyglass. Row 2: woman suggesting a change lightbulb to friend; adult women's sports team; founders placing first brick of building; original design prototype glowing. Row 3: vacant chair with green check; dark thundercloud threatening town; person reporting theft at police desk; pure air wind over mountains. Row 4: firmly rooted tree; woman assigning task to coworker; free bird leaving flock; chairs carefully arranged in rows.

### [Sheet 1277](../lemmas/illustrations/sheets/1277.webp)

Row 1: pure green paint brush swatch; running away from falling rocks; person casting long shadow; magnifier over checkmark. Row 2: sports tournament bracket trophy; bathroom with bathtub; quotation marks over book; medicine bottle and pills. Row 3: curved path around building; fairy tale book with castle; message broadcast from phone; eraser rubbing away red mistake. Row 4: measuring table with tape; wooden planks; down arrow; businessman carrying briefcase.

### [Sheet 1309](../lemmas/illustrations/sheets/1309.webp)

Row 1: sandy beach and waves; two people moving table; white dinner plate; train and bus. Row 2: road sign; letter A; gluing photo onto paper; flower. Row 3: cloud pouring rain; woman lending book to friend; typing passcode on keypad; staff in uniform. Row 4: border between two countries with checkpoint; active runner; writing musical score; theatrical show under lights.

### [Sheet 1334](../lemmas/illustrations/sheets/1334.webp)

Row 1: empty wallet with unpaid invoices; brain with glowing bulb; baker kneading dough; television broadcast antenna. Row 2: technicians installing equipment; happy adult boyfriend holding flowers; excited woman with happy tears; rich man surrounded by coins. Row 3: wooden viewing platform above coast; growth from seed to flowering plant; submitting proposal to ballot box; daily routine morning cup and clock. Row 4: team pulling rope together; company headquarters; man estimating price with calculator; graded exam paper.

### [Sheet 1345](../lemmas/illustrations/sheets/1345.webp)

Row 1: biological cell with nucleus; receiving euro banknotes; bottle and glass of milk; Cuban flag. Row 2: ball below wooden table; medal awarded to smiling person; champion on podium; magnifying glass over red error cross. Row 3: snowflake and ice; town mayor wearing sash; train arriving at station; children's toys. Row 4: human brain; handing trophy to winner; Colombian flag; factory machine.

### [Sheet 1383](../lemmas/illustrations/sheets/1383.webp)

Row 1: speed dial slowing down; energy saving lightbulb with leaf; wedding couple at ceremony; filing document safely in folder. Row 2: train station with clock; rugged coastline cliffs; teenage student with backpack; live music concert. Row 3: minor car accident dented car no injuries; dense forest; flower garden; large conference hall. Row 4: credit card; watercolor painting on easel; 3D cube with dimension arrows; near empty wallet.

### [Sheet 1418](../lemmas/illustrations/sheets/1418.webp)

Row 1: factory producing more packages; tax papers and calculator; purchases in shopping cart; surprise gift box opening. Row 2: tote bag; blazing sun with heat waves; electronic circuit board; broadcasting antenna emitting signal. Row 3: dismissed employee leaving office carrying box; red minus sign; delivery van with packages; walking across bridge. Row 4: hands rejecting sheet of paper; blue paint brushstroke; handwritten signature flourish and pen; empty seat among occupied seats.

### [Sheet 1454](../lemmas/illustrations/sheets/1454.webp)

Row 1: winding route marked on map; web browser globe; woman hanging laundry to dry; dry cracked ground. Row 2: reviewing report with pencil; bottle of olive oil with olives; arrow pointing RIGHT; shop facade. Row 3: stylized virus; depositing money in bank; workshop with tools; tourist with camera and suitcase. Row 4: moving chair away from fireplace; loudspeaker blaring; adult in teal shirt touching upper chest; three circular cycle arrows.

### [Sheet 1473](../lemmas/illustrations/sheets/1473.webp)

Row 1: data table with rows and columns; falling sales graph; two identical red apples; one neighbor pointing accusingly at another. Row 2: office employee with ID badge; peaceful protester holding dove sign; elderly man with glasses; cooking gas stove blue flame. Row 3: church and chapel bell; hands cradling green earth; three step illustrated method; two people bowing politely to each other. Row 4: gold recognition award plaque; repeating waveform; green checkmark; resident standing at home entrance.
