const coupons = {
  KNIGHT10: 60,
  BYTEBOOST: 120,
  RUNE: 180,
  MILLION: 1000000,
  ILOVEKNIGHTSSHOP: 0
};

const allItems = [
  { id: 'steel-sword', name: 'Steel Sword', type: 'Weapon', price: 80, icon: '🗡️', attack: 18, defense: 4, magic: 0, speed: 6, hp: 10 },
  { id: 'arcane-shield', name: 'Arcane Shield', type: 'Armor', price: 120, icon: '🛡️', attack: 5, defense: 24, magic: 8, speed: 2, hp: 18 },
  { id: 'moon-potion', name: 'Moon Potion', type: 'Consumable', price: 55, icon: '🧪', attack: 2, defense: 0, magic: 6, speed: 3, hp: 22 },
  { id: 'dragon-helm', name: 'Dragon Helm', type: 'Armor', price: 160, icon: '🪖', attack: 8, defense: 20, magic: 10, speed: 5, hp: 24 },
  { id: 'crystal-orb', name: 'Crystal Orb', type: 'Relic', price: 95, icon: '🔮', attack: 0, defense: 6, magic: 28, speed: 9, hp: 12 },
  { id: 'shadow-boots', name: 'Shadow Boots', type: 'Armor', price: 110, icon: '🥾', attack: 7, defense: 10, magic: 4, speed: 18, hp: 18 },
  { id: 'flame-censer', name: 'Flame Censer', type: 'Relic', price: 70, icon: '🔥', attack: 12, defense: 2, magic: 18, speed: 5, hp: 10 },
  { id: 'thunder-bow', name: 'Thunder Bow', type: 'Weapon', price: 140, icon: '🏹', attack: 24, defense: 4, magic: 12, speed: 16, hp: 15 },
  { id: 'frost-ring', name: 'Frost Ring', type: 'Accessory', price: 75, icon: '❄️', attack: 6, defense: 8, magic: 18, speed: 12, hp: 8 },
  { id: 'sunforge-spear', name: 'Sunforge Spear', type: 'Weapon', price: 185, icon: '🗡️', attack: 26, defense: 8, magic: 14, speed: 10, hp: 20 },
  { id: 'raven-helm', name: 'Raven Helm', type: 'Armor', price: 210, icon: '🪖', attack: 11, defense: 22, magic: 14, speed: 9, hp: 30 },
  { id: 'mist-vial', name: 'Mist Vial', type: 'Consumable', price: 90, icon: '🧴', attack: 4, defense: 2, magic: 18, speed: 10, hp: 26 },
  { id: 'ember-knight', name: 'Ember Knight', type: 'Ally', price: 175, icon: '🛡️', attack: 22, defense: 16, magic: 8, speed: 11, hp: 46 },
  { id: 'mira-ranger', name: 'Mira Ranger', type: 'Ally', price: 190, icon: '🏹', attack: 25, defense: 10, magic: 12, speed: 20, hp: 38 },
  { id: 'seren-mage', name: 'Seren Mage', type: 'Ally', price: 220, icon: '🔮', attack: 14, defense: 8, magic: 32, speed: 15, hp: 36 },
  { id: 'stone-titan', name: 'Stone Titan', type: 'Ally', price: 260, icon: '🪨', attack: 30, defense: 28, magic: 8, speed: 9, hp: 62 },
  { id: 'vale-healer', name: 'Vale Healer', type: 'Ally', price: 200, icon: '✨', attack: 10, defense: 14, magic: 24, speed: 13, hp: 52 },
  { id: 'sable-scout', name: 'Sable Scout', type: 'Ally', price: 245, icon: '🐺', attack: 27, defense: 12, magic: 16, speed: 24, hp: 40 },
  { id: 'lynx-sage', name: 'Lynx Sage', type: 'Ally', price: 280, icon: '🦊', attack: 18, defense: 16, magic: 29, speed: 19, hp: 50 },
  { id: 'wyvern-rider', name: 'Wyvern Rider', type: 'Ally', price: 320, icon: '🐉', attack: 32, defense: 18, magic: 15, speed: 21, hp: 58 },
  { id: 'guild-axe', name: 'Guild Axe', type: 'Weapon', price: 120, icon: '🪓', attack: 20, defense: 6, magic: 0, speed: 5, hp: 12 },
  { id: 'watcher-lantern', name: 'Watcher Lantern', type: 'Relic', price: 115, icon: '🏮', attack: 6, defense: 8, magic: 22, speed: 7, hp: 18 },
  { id: 'iron-cuirass', name: 'Iron Cuirass', type: 'Armor', price: 130, icon: '🧥', attack: 9, defense: 20, magic: 2, speed: 7, hp: 22 },
  { id: 'silver-sigil', name: 'Silver Sigil', type: 'Relic', price: 135, icon: '💠', attack: 8, defense: 10, magic: 24, speed: 8, hp: 14 },
  { id: 'phoenix-tea', name: 'Phoenix Tea', type: 'Consumable', price: 85, icon: '🍵', attack: 3, defense: 4, magic: 12, speed: 6, hp: 28 },
  { id: 'storm-talisman', name: 'Storm Talisman', type: 'Accessory', price: 145, icon: '⚡', attack: 10, defense: 8, magic: 26, speed: 20, hp: 16 },
  { id: 'royal-halberd', name: 'Royal Halberd', type: 'Weapon', price: 180, icon: '⚔️', attack: 28, defense: 12, magic: 10, speed: 9, hp: 18 },
  { id: 'gilded-mail', name: 'Gilded Mail', type: 'Armor', price: 175, icon: '🧵', attack: 10, defense: 24, magic: 8, speed: 8, hp: 32 },
  { id: 'granite-staff', name: 'Granite Staff', type: 'Weapon', price: 160, icon: '🪵', attack: 16, defense: 10, magic: 27, speed: 6, hp: 20 },
  { id: 'star-soup', name: 'Star Soup', type: 'Consumable', price: 105, icon: '🥣', attack: 5, defense: 4, magic: 16, speed: 11, hp: 30 },
  { id: 'ivy-ward', name: 'Ivy Ward', type: 'Accessory', price: 110, icon: '🌿', attack: 7, defense: 9, magic: 20, speed: 10, hp: 22 },
  { id: 'cinder-kin', name: 'Cinder Kin', type: 'Ally', price: 260, icon: '🔥', attack: 29, defense: 18, magic: 18, speed: 15, hp: 56 },
  { id: 'pearl-mender', name: 'Pearl Mender', type: 'Ally', price: 230, icon: '💎', attack: 12, defense: 20, magic: 28, speed: 14, hp: 60 },
  { id: 'night-hawk', name: 'Night Hawk', type: 'Ally', price: 290, icon: '🦅', attack: 31, defense: 15, magic: 17, speed: 26, hp: 46 },
  { id: 'glass-druid', name: 'Glass Druid', type: 'Ally', price: 275, icon: '🌙', attack: 16, defense: 14, magic: 34, speed: 18, hp: 54 },
  { id: 'ash-vanguard', name: 'Ash Vanguard', type: 'Ally', price: 310, icon: '🛡️', attack: 33, defense: 27, magic: 11, speed: 12, hp: 68 },
  { id: 'sylvan-falcon', name: 'Sylvan Falcon', type: 'Ally', price: 300, icon: '🦉', attack: 28, defense: 15, magic: 18, speed: 27, hp: 48 },
  { id: 'star-chart', name: 'Star Chart', type: 'Relic', price: 150, icon: '📜', attack: 8, defense: 8, magic: 30, speed: 12, hp: 18 },
  { id: 'sunbarrel', name: 'Sunbarrel', type: 'Relic', price: 160, icon: '🛢️', attack: 12, defense: 12, magic: 26, speed: 8, hp: 24 },
  { id: 'iron-mace', name: 'Iron Mace', type: 'Weapon', price: 125, icon: '🔨', attack: 22, defense: 10, magic: 2, speed: 7, hp: 10 },
  { id: 'glacier-vow', name: 'Glacier Vow', type: 'Accessory', price: 155, icon: '🧊', attack: 9, defense: 18, magic: 22, speed: 13, hp: 19 },
  { id: 'dawn-apple', name: 'Dawn Apple', type: 'Consumable', price: 95, icon: '🍏', attack: 2, defense: 5, magic: 10, speed: 5, hp: 32 },
  { id: 'copper-plate', name: 'Copper Plate', type: 'Armor', price: 120, icon: '🧤', attack: 8, defense: 16, magic: 3, speed: 4, hp: 20 },
  { id: 'sapphire-crown', name: 'Sapphire Crown', type: 'Accessory', price: 165, icon: '👑', attack: 11, defense: 12, magic: 27, speed: 15, hp: 20 },
  { id: 'gale-sabre', name: 'Gale Sabre', type: 'Weapon', price: 170, icon: '🗡️', attack: 29, defense: 7, magic: 14, speed: 23, hp: 16 },
  { id: 'moss-plate', name: 'Moss Plate', type: 'Armor', price: 150, icon: '🌲', attack: 10, defense: 21, magic: 11, speed: 7, hp: 28 },
  { id: 'runebloom', name: 'Runebloom', type: 'Relic', price: 175, icon: '🌼', attack: 10, defense: 12, magic: 31, speed: 18, hp: 16 },
  { id: 'jade-potion', name: 'Jade Potion', type: 'Consumable', price: 100, icon: '🧪', attack: 4, defense: 3, magic: 16, speed: 10, hp: 36 },
  { id: 'thorn-blade', name: 'Thorn Blade', type: 'Weapon', price: 190, icon: '🗡️', attack: 31, defense: 8, magic: 12, speed: 17, hp: 16 },
  { id: 'ember-guard', name: 'Ember Guard', type: 'Ally', price: 330, icon: '🛡️', attack: 34, defense: 26, magic: 13, speed: 11, hp: 74 },
  { id: 'highland-scout', name: 'Highland Scout', type: 'Ally', price: 345, icon: '🏹', attack: 36, defense: 16, magic: 18, speed: 30, hp: 56 },
  { id: 'aurora-archivist', name: 'Aurora Archivist', type: 'Ally', price: 360, icon: '📚', attack: 18, defense: 18, magic: 38, speed: 20, hp: 58 },
  { id: 'rune-priest', name: 'Rune Priest', type: 'Ally', price: 350, icon: '✨', attack: 17, defense: 22, magic: 40, speed: 17, hp: 64 },
  { id: 'azure-warden', name: 'Azure Warden', type: 'Ally', price: 375, icon: '🛡️', attack: 38, defense: 30, magic: 18, speed: 14, hp: 82 },
  { id: 'dawn-sentinel', name: 'Dawn Sentinel', type: 'Ally', price: 395, icon: '🌅', attack: 42, defense: 24, magic: 16, speed: 18, hp: 78 },
  { id: 'starforged-helm', name: 'Starforged Helm', type: 'Armor', price: 200, icon: '👑', attack: 12, defense: 26, magic: 16, speed: 8, hp: 34 },
  { id: 'lunar-bastion', name: 'Lunar Bastion', type: 'Relic', price: 210, icon: '🌙', attack: 9, defense: 20, magic: 28, speed: 12, hp: 30 }
];

const itemLore = {
  'steel-sword': ['A dependable blade of tempered steel, balanced for a knight’s first campaign.', 'A village smith forged it from a fallen meteor’s iron. The guild chose it as the first weapon carried on the old road.'],
  'arcane-shield': ['A warding shield etched with runes that turn aside both steel and stray magic.', 'Its first bearer survived a siege by tracing the shield’s forgotten runes in moonlight. The markings have guarded the guild ever since.'],
  'moon-potion': ['A silver-blue draught that restores vitality and steadies the mind under moonlight.', 'A traveling apothecary bottled dew from the Moonwell after a long winter. Scouts still swear it shines brightest before a battle.'],
  'dragon-helm': ['A heavy helm reinforced with dragon scale, built to protect without dulling a warrior’s senses.', 'The scales were gathered after a dragon left the highlands. The smith who shaped them vanished, leaving only this warm, faintly humming helm.'],
  'crystal-orb': ['A clear focus crystal that gathers stray magic and reveals hidden currents of power.', 'An astronomer used it to chart a comet, then gifted it to the guild when the orb began showing roads no map contained.'],
  'shadow-boots': ['Light leather boots that soften each step and lend their wearer uncanny speed.', 'A courier crossed the haunted marsh unseen in these boots. They were found at the guild gate the next morning, still dry.'],
  'flame-censer': ['A brass censer whose steady ember strengthens spells and warms nearby allies.', 'Monks once carried its flame between mountain shrines. The fire never went out, even when the shrines were lost.'],
  'thunder-bow': ['A longbow strung with storm-silk, releasing arrows with the force of a thunderclap.', 'Its maker trapped a bolt of lightning in the bow’s polished core. The first shot was heard from three valleys away.'],
  'frost-ring': ['A pale ring that cools the air around its bearer and sharpens magical focus.', 'Carved from river ice that never melted, it passed from healer to healer during the great thaw.'],
  'sunforge-spear': ['A radiant spear balanced for powerful thrusts and tempered in a sunlit forge.', 'Legend says its first strike split a battlefield cloud and ended a decade of darkness over the southern marches.'],
  'raven-helm': ['A dark, keen-sighted helm made for scouts who keep watch through the longest night.', 'A raven dropped a black feather at the forge every dawn until the smith shaped this helm. The bird never returned.'],
  'mist-vial': ['A restorative vapor sealed in glass, useful for mending wounds and masking a retreat.', 'The vial was distilled by lighthouse keepers from the fog that hid their island from raiders. One breath can still summon its silver veil.'],
  'ember-knight': ['A loyal ally in scorched armor, equally ready to guard the line or lead a charge.', 'The knight stayed behind to defend a burning bridge so refugees could escape. The guild found them at dawn, still standing among the embers.'],
  'mira-ranger': ['A sharp-eyed ranger whose bow and quick footwork make her a master of the open road.', 'Mira mapped the forest trails after rescuing a lost caravan. She joined the guild only after every traveler made it home.'],
  'seren-mage': ['A practiced mage who channels precise spells from a calm and disciplined mind.', 'Seren learned magic by listening to the bells of an abandoned observatory. Each spell she casts echoes with their old harmony.'],
  'stone-titan': ['A steadfast giant whose granite hide and immense strength anchor any formation.', 'Awakened beneath a collapsed mountain pass, the Titan lifted the rocks that had trapped an entire village. It has walked with the guild ever since.'],
  'vale-healer': ['A compassionate healer who mends wounds with restorative light and quiet resolve.', 'Vale once treated both sides of a border skirmish beneath a white banner. The truce that followed became the guild’s first pact.'],
  'sable-scout': ['A tireless scout with a wolf’s instincts, able to find a safe route through wild country.', 'Sable led the guild through a blizzard by following old wolf tracks. The pack watched from the ridge until the last traveler passed.'],
  'lynx-sage': ['A perceptive sage whose nimble movements and deep knowledge unravel difficult magic.', 'The Sage guarded a library hidden in the pines for generations. It left only when the shelves began whispering the guild’s name.'],
  'wyvern-rider': ['A daring rider and their wyvern, unmatched at scouting the skies and striking swiftly.', 'After rescuing a young wyvern from a hunter’s snare, the rider forged a bond that carried them above every wall in the realm.'],
  'guild-axe': ['A broad-headed axe stamped with the guild mark, built for reliable work and hard fights.', 'Carpenters and guards forged it together to rebuild the guild hall. Its first battle was fought defending the very doors it helped make.'],
  'watcher-lantern': ['A patient lantern that exposes hidden paths and keeps watch over a sleeping camp.', 'Its blue flame was lit by the last keeper of an ancient watchtower. It flickers whenever danger approaches from the dark.'],
  'iron-cuirass': ['A sturdy iron breastplate that protects the wearer while preserving room to move.', 'The cuirass was hammered from the gates of a ruined fort. Every dent marks a defense held for someone else.'],
  'silver-sigil': ['A polished silver charm that steadies defensive wards and amplifies spellwork.', 'A treaty-maker carried the sigil between rival courts. Its silver remained untarnished through every negotiation.'],
  'phoenix-tea': ['A fragrant restorative brew that rekindles strength after exhausting battles.', 'The tea leaves grew where a phoenix shed its first feather. A monastery guarded the recipe until its final novice joined the guild.'],
  'storm-talisman': ['A charged talisman that channels storm energy into quick, forceful movements.', 'Sailors tied it to their mast during a season of endless storms. When the skies cleared, they gave it to the first knight they met.'],
  'royal-halberd': ['A commanding polearm combining a strong blade with the reach to control a battlefield.', 'The royal guard laid down this halberd rather than enforce an unjust decree. Its crest was replaced with the guild’s emblem.'],
  'gilded-mail': ['Flexible mail threaded with gold, offering strong protection without sacrificing agility.', 'A guild artisan repaired it with fragments of a ceremonial banner. The gold thread now marks every place the armor once saved a life.'],
  'granite-staff': ['A weighty staff that grounds its wielder and channels deep, earthbound magic.', 'Cut from a pillar in a forgotten quarry, it began to hum when carried near the old mountain roads.'],
  'star-soup': ['A nourishing broth infused with celestial herbs to restore a traveler’s strength.', 'The recipe came from an astronomer who cooked beneath open skies. Each bowl was named for a constellation the guild had yet to discover.'],
  'ivy-ward': ['A living charm of woven ivy that forms a gentle shield and carries nature magic.', 'It grew around a ruined shrine after its guardian fell. The vines opened when a healer offered water to the roots.'],
  'cinder-kin': ['A fiery companion whose ember-born strength burns bright in the thick of battle.', 'Born from the last coals of a village hearth, this ally sought the people who kept its flame alive through winter.'],
  'pearl-mender': ['A calm support ally who combines protective skill with restorative pearl magic.', 'The Mender recovered a pearl from a storm-wrecked ship and used its light to guide survivors home. The pearl has never dimmed.'],
  'night-hawk': ['A swift aerial ally who surveys the battlefield and dives at just the right moment.', 'It once carried messages between besieged watchposts after every rider had been turned back. The guild gave it a place at the table.'],
  'glass-druid': ['A thoughtful druid who bends moonlit nature magic with unusual precision.', 'The Druid tended a crystal garden that bloomed only at night. When the glass flowers began to fade, they set out to find their lost source.'],
  'ash-vanguard': ['A heavily armored defender who protects allies and holds ground under pressure.', 'The Vanguard walked through the ashes of a fallen keep carrying its banner. Every survivor who saw it found the courage to follow.'],
  'sylvan-falcon': ['A keen forest falcon that scouts from above and strikes with remarkable speed.', 'Raised by wardens of the greenwood, it returned each spring with news from distant trails. This year, it brought the guild a map.'],
  'star-chart': ['An enchanted chart that turns the night sky into a guide for travelers and spellcasters.', 'A navigator drew it during a voyage with no horizon. The stars shifted, but the chart always pointed toward a safe harbor.'],
  'sunbarrel': ['A sun-warmed relic that stores radiant energy for protection and powerful strikes.', 'Found in a desert observatory, the barrel held sunlight from a summer long past. Its first keeper used that warmth to save a frozen caravan.'],
  'iron-mace': ['A compact iron mace designed to deliver dependable force through heavy armor.', 'A blacksmith made it from the iron lock of a prison opened by the guild. The weapon became a promise that no one would be left behind.'],
  'glacier-vow': ['A cool-toned charm that strengthens defenses and focuses icy magic.', 'Two explorers exchanged vows beside a glacier that had stood for ages. The charm survived their journey and remembers their promise.'],
  'dawn-apple': ['A crisp enchanted fruit that restores health and brings a little warmth to the spirit.', 'The first apple ripened on a tree planted after a long siege. Its golden skin became a sign that the valley could begin again.'],
  'copper-plate': ['A light copper guard that offers practical protection for everyday guild work.', 'Repaired many times with scraps from the guild workshop, this plate bears the marks of every apprentice who helped save it.'],
  'sapphire-crown': ['A sapphire-set circlet that sharpens magical senses and inspires steady leadership.', 'A queen wore it while rebuilding her city, then gifted it to the guild when peace finally took root.'],
  'gale-sabre': ['A curved sabre that catches the wind, letting its wielder move and strike in a flash.', 'A duelist carried it across the high passes without ever drawing it in anger. The blade first sang when used to defend a stranded caravan.'],
  'moss-plate': ['A nature-blessed armor plate that turns forest growth into resilient protection.', 'Moss covered the armor while its wearer guarded a grove for a hundred years. When the grove was safe, the armor was offered to a new guardian.'],
  'runebloom': ['A rare flowering relic whose runes channel magic into quick, forceful bursts.', 'The bloom appeared in a battlefield long after the fighting ended. A field medic carried it home, and peace took hold soon after.'],
  'jade-potion': ['A bright green tonic that restores health and clears the mind for another encounter.', 'Brewers of the eastern gardens perfected it for messengers crossing the jade mountains. The recipe is shared with every guild courier.'],
  'thorn-blade': ['A keen-edged sword with a thorned guard, made to punish enemies who press too close.', 'The blade was fashioned from a briar that grew around a sealed gate. It was drawn only when the gate opened from within.'],
  'ember-guard': ['A seasoned ally in heat-tempered armor, able to defend the guild through fierce assaults.', 'The Guard held a volcanic pass open long enough for an evacuation. The rescued settlement now sends a new recruit each year.'],
  'highland-scout': ['A sure-footed scout whose long-range aim and quick pace excel across rugged terrain.', 'The Scout mapped a route over the highlands after the old bridge fell. Every marker along the path bears a small guild arrow.'],
  'aurora-archivist': ['A learned ally who preserves old knowledge and turns it into powerful magical insight.', 'The Archivist recovered scattered records beneath the northern lights. The pages rearrange themselves whenever a new story is added.'],
  'rune-priest': ['A devoted spellcaster who combines protective rites with potent rune magic.', 'The Priest restored the runes on a ruined roadside shrine, one letter at a time. Travelers began leaving offerings of thanks before the work was done.'],
  'azure-warden': ['A formidable guardian whose blue armor and practiced magic protect the whole party.', 'The Warden defended the Azure Gate through seven nights of siege. At sunrise, the attackers laid down their arms and asked to join the watch.'],
  'dawn-sentinel': ['A vigilant ally who draws strength from the first light and rallies nearby companions.', 'The Sentinel kept a beacon burning through a winter without sunrise. When dawn returned, the first light settled on its shield.'],
  'starforged-helm': ['A rare helm tempered with star-metal, built to defend against physical and magical threats.', 'Forged from a fragment that fell during a meteor shower, it was carried by a guardian who watched the night sky for returning lights.'],
  'lunar-bastion': ['A moonlit relic that surrounds its bearer with a durable ward and quiet magical strength.', 'The Bastion was discovered beneath an eclipse altar. It protected the nearby village until the moon emerged, then chose a new keeper.']
};

const SHOP_SIZE = 10;
const categoryAchievementTypes = ['Weapon', 'Armor', 'Ally', 'Relic', 'Consumable', 'Accessory'];

const endingScenes = [
  {
    title: 'The last page',
    copy: 'The final sealed page opens. Every relic, weapon, and companion has found its place in the guild ledger.'
  },
  {
    title: 'A guild united',
    copy: 'Merlin-Byte closes the ledger as the companions gather around the forge. The Byterium Road is safe again, and the realm celebrates your work.'
  },
  {
    title: 'A legend is forged',
    copy: 'You uncovered every page, gathered every good, and carried the guild to the end of the Byterium Road. The realm will remember your name.'
  }
];
let endingSceneIndex = 0;

const achievements = [
  { id: 'first-steps', title: 'First Steps', description: 'Buy your first item.', check: () => state.ownedIds.size >= 1 },
  { id: 'guild-binder', title: 'Guild Binder', description: 'Own 3 items.', check: () => getTotalOwnedCount() >= 3 },
  { id: 'forge-scout', title: 'Forge Scout', description: 'Own 5 items.', check: () => getTotalOwnedCount() >= 5 },
  { id: 'battle-ready', title: 'Battle Ready', description: 'Reach 150 team power.', check: () => getTeamStats().power >= 150 },
  { id: 'silver-ledger', title: 'Silver Ledger', description: 'Spend 5,000 Byterium.', check: () => state.spent >= 5000 },
  { id: 'potion-keeper', title: 'Potion Keeper', description: 'Own a consumable.', check: () => getOwnedTypeCount('Consumable') > 0 },
  { id: 'veteran-rank', title: 'Veteran Rank', description: 'Own 10 items.', check: () => getTotalOwnedCount() >= 10 },
  { id: 'banner-bearer', title: 'Banner Bearer', description: 'Own 5 allies.', check: () => getOwnedTypeCount('Ally') >= 5 },
  { id: 'roadside-victor', title: 'Roadside Victor', description: 'Win 3 encounters.', check: () => state.roadsideWins >= 3 },
  { id: 'wealthy-warden', title: 'Wealthy Warden', description: 'Reach 2,000 Byterium.', check: () => state.wallet >= 2000 },
  { id: 'true-ally', title: 'True Ally', description: 'Own 8 allies.', check: () => getOwnedTypeCount('Ally') >= 8 },
  { id: 'guild-master', title: 'Guild Master', description: 'Reach 500 team power.', check: () => getTeamStats().power >= 500 },
  { id: 'grand-campaign', title: 'Grand Campaign', description: 'Spend 250,000 Byterium.', check: () => state.spent >= 250000 },
  { id: 'crown-of-the-realm', title: 'Crown of the Realm', description: 'Own 25 items.', check: () => getTotalOwnedCount() >= 25 },
  { id: 'coin-hoarder', title: 'Coin Hoarder', description: 'Hold 10,000 Byterium.', check: () => state.wallet >= 10000 },
  { id: 'peace-at-last', title: 'Peace at Last', description: 'Spend 1,000,000 and own every item.', check: () => state.spent >= 1000000 && state.ownedIds.size === allItems.length },
  { id: 'guild-chronicler', title: 'Guild Chronicler', description: 'Discover 25 different goods.', check: () => state.ownedIds.size >= 25 },
  { id: 'road-seasoned', title: 'Road-Seasoned', description: 'Win 15 roadside clashes.', check: () => state.roadsideWins >= 15 },
  { id: 'quartermaster', title: 'Quartermaster', description: 'Own 50 goods in total.', check: () => getTotalOwnedCount() >= 50 },
  { id: 'deep-coffers', title: 'Deep Coffers', description: 'Spend 10,000 Byterium.', check: () => state.spent >= 10000 },
  { id: 'byterium-legend', title: 'Byterium Legend', description: 'Own 100 goods and discover every item.', check: () => getTotalOwnedCount() >= 100 && state.ownedIds.size === allItems.length },
  ...categoryAchievementTypes.map(type => ({
    id: `full-${type.toLowerCase()}-collection`,
    title: `${type} Collector`,
    description: `Own every ${type.toLowerCase()} item.`,
    check: () => {
      const categoryItems = allItems.filter(item => item.type === type);
      return categoryItems.length > 0 && categoryItems.every(item => state.ownedIds.has(item.id));
    }
  })),
  { id: 'the-last-page', title: 'The Last Page', description: 'Discover every good and complete the campaign.', check: () => state.ownedIds.size === allItems.length }
];

const state = {
  wallet: 420,
  cart: [],
  couponBonus: 0,
  couponUsed: new Set(),
  ownedIds: new Set(),
  itemCounts: new Map(),
  spent: 0,
  achievements: new Set(),
  shop: [],
  roadsideWins: 0,
  kingMode: false,
  hatredMode: false,
  finalCutsceneShown: false
};

const startScreenEl = document.getElementById('startScreen');
const startGameBtn = document.getElementById('startGameBtn');
const endingScreenEl = document.getElementById('endingScreen');
const endingTitleEl = document.getElementById('endingTitle');
const endingCopyEl = document.getElementById('endingCopy');
const endingSceneCounterEl = document.getElementById('endingSceneCounter');
const endingContinueBtn = document.getElementById('endingContinueBtn');
const shopRootEl = document.getElementById('shopRoot');
const walletAmountEl = document.getElementById('walletAmount');
const cartItemsEl = document.getElementById('cartItems');
const cartCountEl = document.getElementById('cartCount');
const subtotalEl = document.getElementById('subtotal');
const couponBonusEl = document.getElementById('couponBonus');
const totalEl = document.getElementById('total');
const couponInput = document.getElementById('couponInput');
const couponStatusEl = document.getElementById('couponStatus');
const applyCouponBtn = document.getElementById('applyCoupon');
const checkoutBtn = document.getElementById('checkoutBtn');
const catalogEl = document.getElementById('catalog');
const stockCountEl = document.getElementById('stockCount');
const rerollBtn = document.getElementById('rerollBtn');
const toggleAchievementsBtn = document.getElementById('toggleAchievements');
const achievementBoxEl = document.getElementById('achievementBox');
const achievementListEl = document.getElementById('achievementList');
const inventoryListEl = document.getElementById('inventoryList');
const inventoryCountEl = document.getElementById('inventoryCount');
const passiveIncomeValueEl = document.getElementById('passiveIncomeValue');
const teamPowerValueEl = document.getElementById('teamPowerValue');
const atkBarEl = document.getElementById('atkBar');
const defBarEl = document.getElementById('defBar');
const magBarEl = document.getElementById('magBar');
const spdBarEl = document.getElementById('spdBar');
const hpBarEl = document.getElementById('hpBar');
const atkStatEl = document.getElementById('atkStat');
const defStatEl = document.getElementById('defStat');
const magStatEl = document.getElementById('magStat');
const spdStatEl = document.getElementById('spdStat');
const hpStatEl = document.getElementById('hpStat');
const battleBtn = document.getElementById('battleBtn');
const enemyDiceEl = document.getElementById('enemyDice');
const enemyPowerEl = document.getElementById('enemyPower');
const teamPowerEnemyEl = document.getElementById('teamPowerEnemy');
const battleResultEl = document.getElementById('battleResult');

function formatByterium(value) {
  return `${value} B`;
}

function getOwnedTypeCount(type) {
  return allItems
    .filter(item => item.type === type)
    .reduce((total, item) => total + (state.itemCounts.get(item.id) || 0), 0);
}

function getTotalOwnedCount() {
  return [...state.itemCounts.values()].reduce((total, count) => total + count, 0);
}

function getItemMultiplier(item) {
  if (item.type === 'Ally') return 1.5;
  if (item.type === 'Weapon') return 1.2;
  if (item.type === 'Armor') return 1.1;
  if (item.type === 'Relic') return 1.4;
  if (item.type === 'Accessory') return 1.0;
  if (item.type === 'Consumable') return 1.3;
  return 0.8;
}

function getPassiveIncome() {
  const allyCount = getOwnedTypeCount('Ally');
  const multiplierTotal = allItems
    .filter(item => item.type !== 'Ally')
    .reduce((sum, item) => sum + getItemMultiplier(item) * (state.itemCounts.get(item.id) || 0), 0);

  return Math.max(1, Math.round((1 + allyCount) * (1 + multiplierTotal / 8)));
}

function renderInventory() {
  const owned = allItems.filter(item => (state.itemCounts.get(item.id) || 0) > 0);
  inventoryCountEl.textContent = String(getTotalOwnedCount());

  if (!owned.length) {
    inventoryListEl.innerHTML = '<div class="empty-inventory">Your inventory is empty. Buy an ally, relic, or gear to start building your guild.</div>';
    return;
  }

  inventoryListEl.innerHTML = owned.map(item => {
    const count = state.itemCounts.get(item.id);
    const combinedMultiplier = getItemMultiplier(item) * count;
    return `
    <div class="inventory-item">
      <div class="inventory-icon">${item.icon}</div>
      <div class="inventory-meta">
        <strong>${item.name} <span class="stack-count">×${count}</span></strong>
        <span>${item.type} • combined multiplier x${combinedMultiplier.toFixed(1)}</span>
      </div>
    </div>
  `;
  }).join('');
}

function getCartTotal() {
  return state.cart.reduce((sum, item) => sum + item.price * item.qty, 0);
}

function shuffle(items) {
  const clone = [...items];
  for (let i = clone.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [clone[i], clone[j]] = [clone[j], clone[i]];
  }
  return clone;
}

function generateShop() {
  state.shop = shuffle(allItems).slice(0, Math.min(SHOP_SIZE, allItems.length));
  stockCountEl.textContent = `${state.shop.length} shown`;
}

function refreshShop() {
  generateShop();
  renderCatalog();
}

function renderCatalog() {
  catalogEl.innerHTML = state.shop.map((item) => {
    const count = state.itemCounts.get(item.id) || 0;
    return `
      <article class="item ${item.type === 'Ally' ? 'ally-item' : ''} ${count ? 'owned-item' : ''}" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-icon="${item.icon}">
        <div class="item-visual">${item.icon}</div>
        <div class="item-content">
          <div class="item-tag">${item.type}${count ? ` · owned ${count}` : ''}</div>
          <h3 class="item-name">${item.name}</h3>
          <div class="item-meta">
            <span class="price">${item.price} B</span>
            <button class="add-btn" type="button">${count ? 'Buy again' : 'Add'}</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function getTeamStats() {
  const totals = { attack: 0, defense: 0, magic: 0, speed: 0, hp: 0 };

  allItems.forEach((item) => {
    const count = state.itemCounts.get(item.id) || 0;
    const multiplier = getItemMultiplier(item) * count;
    totals.attack += (item.attack || 0) * multiplier;
    totals.defense += (item.defense || 0) * multiplier;
    totals.magic += (item.magic || 0) * multiplier;
    totals.speed += (item.speed || 0) * multiplier;
    totals.hp += (item.hp || 0) * multiplier;
  });

  Object.keys(totals).forEach(stat => {
    totals[stat] = Math.round(totals[stat]);
  });

  const power = Math.round(
    totals.attack * 1.3 +
    totals.defense * 1.2 +
    totals.magic * 1.4 +
    totals.speed * 1.1 +
    totals.hp * 0.9
  );

  return { ...totals, power };
}

function updateTeamPower() {
  const stats = getTeamStats();
  const maxValue = Math.max(1, stats.attack, stats.defense, stats.magic, stats.speed, stats.hp);

  const entries = [
    { el: atkBarEl, value: stats.attack, label: atkStatEl },
    { el: defBarEl, value: stats.defense, label: defStatEl },
    { el: magBarEl, value: stats.magic, label: magStatEl },
    { el: spdBarEl, value: stats.speed, label: spdStatEl },
    { el: hpBarEl, value: stats.hp, label: hpStatEl }
  ];

  entries.forEach(({ el, value, label }) => {
    const percent = Math.min(100, (value / maxValue) * 100);
    el.style.setProperty('--level', `${percent}%`);
    label.textContent = value;
  });

  teamPowerValueEl.textContent = stats.power;
  teamPowerEnemyEl.textContent = stats.power;
}

function renderAchievements() {
  achievementListEl.innerHTML = achievements.map((achievement) => {
    const unlocked = state.achievements.has(achievement.id);
    return `
      <div class="achievement ${unlocked ? 'unlocked' : 'locked'}">
        <span class="achievement-badge">${unlocked ? '✓' : '•'}</span>
        <div>
          <strong>${achievement.title}</strong>
          <small>${achievement.description}</small>
        </div>
      </div>
    `;
  }).join('');
}

function checkAchievements() {
  achievements.forEach((achievement) => {
    if (achievement.check()) {
      state.achievements.add(achievement.id);
    }
  });

  if (state.ownedIds.size === allItems.length && !state.finalCutsceneShown) {
    achievements.forEach(achievement => state.achievements.add(achievement.id));
    state.finalCutsceneShown = true;
    renderEndingScene(0);
    endingScreenEl.hidden = false;
    endingContinueBtn.focus();
  }

  renderAchievements();
}

function renderEndingScene(index) {
  const scene = endingScenes[index];
  endingTitleEl.textContent = scene.title;
  endingCopyEl.textContent = scene.copy;
  endingSceneCounterEl.textContent = `Scene ${index + 1} of ${endingScenes.length}`;
  endingContinueBtn.textContent = index === endingScenes.length - 1 ? 'Continue exploring' : 'Next scene';
}

function advanceEndingScene() {
  if (endingSceneIndex === endingScenes.length - 1) {
    endingScreenEl.hidden = true;
    return;
  }

  endingSceneIndex += 1;
  renderEndingScene(endingSceneIndex);
}

function updateWallet() {
  walletAmountEl.textContent = state.wallet;
  const effects = [
    state.kingMode ? '+ 1,000,000/s' : '',
    state.hatredMode ? '- 100,000/s' : ''
  ].filter(Boolean);
  passiveIncomeValueEl.textContent = `${getPassiveIncome()} / 2s${effects.length ? ` ${effects.join(' ')}` : ''}`;
}

function updateCartUI() {
  const totalItems = state.cart.reduce((sum, item) => sum + item.qty, 0);
  cartCountEl.textContent = `${totalItems} item${totalItems === 1 ? '' : 's'}`;

  if (state.cart.length === 0) {
    cartItemsEl.innerHTML = '<div class="empty-cart">Your cart is empty, knight.</div>';
  } else {
    cartItemsEl.innerHTML = state.cart.map(item => `
      <div class="cart-item">
        <div>
          <h4>${item.name}</h4>
          <div class="cart-details">
            <span>${formatByterium(item.price)}</span>
            <div class="qty-controls">
              <button class="qty-btn" data-action="decrease" data-id="${item.id}" type="button">-</button>
              <span>${item.qty}</span>
              <button class="qty-btn" data-action="increase" data-id="${item.id}" type="button">+</button>
            </div>
          </div>
        </div>
        <button class="remove-btn" data-action="remove" data-id="${item.id}" type="button">Remove</button>
      </div>
    `).join('');
  }

  const subtotal = getCartTotal();
  subtotalEl.textContent = formatByterium(subtotal);
  couponBonusEl.textContent = formatByterium(state.couponBonus);
  totalEl.textContent = formatByterium(subtotal);
}

function addToCart(product) {
  const existing = state.cart.find(item => item.id === product.id);

  if (existing) {
    existing.qty += 1;
  } else {
    state.cart.push({ ...product, qty: 1 });
  }

  updateCartUI();
}

function changeQty(id, delta) {
  const item = state.cart.find(entry => entry.id === id);

  if (!item) return;

  item.qty += delta;

  if (item.qty <= 0) {
    state.cart = state.cart.filter(entry => entry.id !== id);
  }

  updateCartUI();
}

function removeItem(id) {
  state.cart = state.cart.filter(item => item.id !== id);
  updateCartUI();
}

function applyCoupon() {
  const code = couponInput.value.trim().toUpperCase();
  const normalizedCode = code.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s_-]+/g, '');

  if (!code) {
    couponStatusEl.textContent = 'Enter a code first.';
    couponStatusEl.classList.add('error');
    return;
  }

  if (state.couponUsed.has(code) || state.couponUsed.has(normalizedCode)) {
    couponStatusEl.textContent = 'That coupon was already claimed.';
    couponStatusEl.classList.add('error');
    return;
  }

  if (normalizedCode === 'ZERARJOGO' || normalizedCode === 'ZERAROJOGO') {
    state.couponUsed.add(normalizedCode);
    allItems.forEach(item => {
      state.ownedIds.add(item.id);
      state.itemCounts.set(item.id, (state.itemCounts.get(item.id) || 0) + 1);
    });
    state.cart = [];
    couponInput.value = '';
    couponStatusEl.textContent = 'Campaign complete! Enjoy the final cutscene.';
    couponStatusEl.classList.remove('error');
    renderCatalog();
    renderInventory();
    renderEncyclopedia();
    updateWallet();
    updateCartUI();
    updateTeamPower();
    checkAchievements();
    return;
  }

  if (normalizedCode === 'GAMEOVER') {
    resetGame();
    couponStatusEl.textContent = 'GAME OVER! Your campaign has been reset.';
    couponStatusEl.classList.remove('error');
    return;
  }

  if (normalizedCode === 'IHATEKNIGHTSSHOP') {
    state.couponUsed.add(normalizedCode);
    state.hatredMode = true;
    couponInput.value = '';
    couponStatusEl.textContent = 'Cursed! You lose up to 100,000 Byterium every second.';
    couponStatusEl.classList.remove('error');
    updateWallet();
    return;
  }

  if (normalizedCode === 'ILOVEKNIGHTSSHOP') {
    state.couponUsed.add(normalizedCode);
    state.kingMode = true;
    couponInput.value = '';
    couponStatusEl.textContent = 'King mode activated! +1,000,000 Byterium per second.';
    couponStatusEl.classList.remove('error');
    updateWallet();
    updateCartUI();
    updateTeamPower();
    checkAchievements();
    return;
  }

  if (!coupons[code]) {
    couponStatusEl.textContent = 'Invalid code.';
    couponStatusEl.classList.add('error');
    return;
  }

  state.couponUsed.add(code);
  state.couponBonus += coupons[code];
  state.wallet += coupons[code];
  couponInput.value = '';
  couponStatusEl.textContent = `Coupon accepted! +${coupons[code]} Byterium added.`;
  couponStatusEl.classList.remove('error');

  updateWallet();
  updateCartUI();
  updateTeamPower();
  checkAchievements();
}

function checkout() {
  const subtotal = getCartTotal();

  if (state.cart.length === 0) {
    couponStatusEl.textContent = 'Your cart is empty.';
    couponStatusEl.classList.add('error');
    return;
  }

  if (state.wallet < subtotal) {
    couponStatusEl.textContent = 'Not enough Byterium to complete the purchase.';
    couponStatusEl.classList.add('error');
    return;
  }

  state.wallet -= subtotal;
  state.spent += subtotal;

  state.cart.forEach(item => {
    const count = (state.itemCounts.get(item.id) || 0) + item.qty;
    state.itemCounts.set(item.id, count);
    state.ownedIds.add(item.id);
  });

  state.cart = [];
  couponInput.value = '';
  couponStatusEl.textContent = 'Purchase complete! Welcome back to the forge.';
  couponStatusEl.classList.remove('error');

  updateWallet();
  updateCartUI();
  renderInventory();
  renderEncyclopedia();
  refreshShop();
  updateTeamPower();
  checkAchievements();
}

function rerollShop() {
  const rerollCost = 25;

  if (state.wallet < rerollCost) {
    couponStatusEl.textContent = `You need ${rerollCost} Byterium to reroll.`;
    couponStatusEl.classList.add('error');
    return;
  }

  state.wallet -= rerollCost;
  generateShop();
  renderCatalog();
  updateWallet();
  couponStatusEl.textContent = 'The forge has refreshed. A new set of relics and allies awaits.';
  couponStatusEl.classList.remove('error');
}

function rollEncounter() {
  const teamStats = getTeamStats();
  const dice = Math.ceil(Math.random() * 20);
  const dangerBias = Math.random() < 0.95
    ? 2.5 + Math.random() * 1.5
    : 0.55 + Math.random() * 0.35;
  const enemyPower = Math.max(450, Math.round(teamStats.power * dangerBias + dice * 12 + Math.random() * 120));

  enemyDiceEl.textContent = dice;
  enemyPowerEl.textContent = enemyPower;

  if (enemyPower > teamStats.power) {
    const loss = Math.max(35, Math.round((enemyPower - teamStats.power) * 1.4 + dice * 3));
    state.wallet = Math.max(0, state.wallet - loss);
    battleResultEl.textContent = `Defeat! The enemy scored ${enemyPower} power and stole ${loss} B.`;
    battleResultEl.classList.add('bad');
    battleResultEl.classList.remove('good');
  } else {
    const gain = Math.max(12, Math.round((teamStats.power - enemyPower) * 0.35 + dice * 5));
    state.wallet += gain;
    state.roadsideWins += 1;
    battleResultEl.textContent = `Victory! Your guild won ${gain} B from a ${dice}-sided clash.`;
    battleResultEl.classList.add('good');
    battleResultEl.classList.remove('bad');
  }

  updateWallet();
  updateTeamPower();
  checkAchievements();
}

function toggleView(target) {
  const views = document.querySelectorAll('.catalog-viewport');
  const buttons = document.querySelectorAll('.tab-btn');

  views.forEach(view => {
    view.classList.toggle('active', view.id === `${target}View`);
  });

  buttons.forEach(button => {
    const active = button.dataset.view === target;
    button.classList.toggle('active', active);
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
  });
}

function renderEncyclopedia() {
  const discoveredCount = allItems.filter(item => (state.itemCounts.get(item.id) || 0) > 0).length;
  document.getElementById('encyclopediaProgress').textContent = `${discoveredCount} / ${allItems.length} discovered`;
  const entries = [...allItems].sort((a, b) => {
    const aDiscovered = (state.itemCounts.get(a.id) || 0) > 0;
    const bDiscovered = (state.itemCounts.get(b.id) || 0) > 0;
    return Number(bDiscovered) - Number(aDiscovered);
  });
  document.getElementById('encyclopediaList').innerHTML = entries.map(item => {
    const count = state.itemCounts.get(item.id) || 0;
    if (!count) {
      return `
        <article class="encyclopedia-entry undiscovered">
          <div class="encyclopedia-icon" aria-hidden="true">?</div>
          <div class="encyclopedia-details">
            <strong>Sealed page</strong>
            <small>Purchase this good to reveal its definition and history.</small>
          </div>
        </article>`;
    }

    const [definition, history] = itemLore[item.id];
    const combinedMultiplier = getItemMultiplier(item) * count;
    return `
      <article class="encyclopedia-entry discovered">
        <div class="encyclopedia-icon" aria-hidden="true">${item.icon}</div>
        <div class="encyclopedia-details">
          <strong>${item.name}</strong>
          <small>${item.type} · ${item.price} B</small>
          <p><b>Definition</b><span>${definition}</span></p>
          <p><b>History</b><span>${history}</span></p>
          <small class="encyclopedia-quantity">Owned: ${count} · combined multiplier: x${combinedMultiplier.toFixed(1)}</small>
          <small>ATK ${item.attack} · DEF ${item.defense} · MAG ${item.magic} · SPD ${item.speed} · HP ${item.hp}</small>
        </div>
      </article>`;
  }).join('');
}

function toggleAchievements() {
  const hidden = achievementBoxEl.classList.toggle('hidden');
  toggleAchievementsBtn.textContent = hidden ? 'Show' : 'Hide';
  toggleAchievementsBtn.setAttribute('aria-label', hidden ? 'Show achievements' : 'Hide achievements');
}

function resetGame() {
  state.wallet = 420;
  state.cart = [];
  state.couponBonus = 0;
  state.couponUsed.clear();
  state.ownedIds.clear();
  state.itemCounts.clear();
  state.spent = 0;
  state.achievements.clear();
  state.roadsideWins = 0;
  state.kingMode = false;
  state.hatredMode = false;
  state.finalCutsceneShown = false;
  endingSceneIndex = 0;

  endingScreenEl.hidden = true;
  startScreenEl.classList.remove('hidden');
  shopRootEl.classList.remove('ready');
  couponInput.value = '';
  enemyDiceEl.textContent = '--';
  enemyPowerEl.textContent = '0';
  battleResultEl.textContent = 'No battle yet.';
  battleResultEl.classList.remove('bad', 'good');
  toggleView('shop');
  achievementBoxEl.classList.remove('hidden');
  toggleAchievementsBtn.textContent = 'Hide';
  toggleAchievementsBtn.setAttribute('aria-label', 'Hide achievements');

  generateShop();
  renderCatalog();
  renderInventory();
  renderEncyclopedia();
  updateWallet();
  updateCartUI();
  updateTeamPower();
  checkAchievements();
}

function startGame() {
  startScreenEl.classList.add('hidden');
  shopRootEl.classList.add('ready');
}

document.addEventListener('click', (event) => {
  const addButton = event.target.closest('.add-btn');
  if (addButton) {
    if (addButton.disabled) {
      return;
    }

    const itemCard = addButton.closest('.item');
    const item = state.shop.find(entry => entry.id === itemCard.dataset.id);

    if (!item) {
      return;
    }

    addToCart({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      icon: item.icon
    });
    return;
  }

  const button = event.target.closest('.qty-btn');
  if (button) {
    const action = button.dataset.action;
    const id = button.dataset.id;
    if (action === 'increase') changeQty(id, 1);
    if (action === 'decrease') changeQty(id, -1);
    return;
  }

  const removeButton = event.target.closest('.remove-btn');
  if (removeButton) {
    removeItem(removeButton.dataset.id);
  }

  const tabButton = event.target.closest('.tab-btn');
  if (tabButton) {
    toggleView(tabButton.dataset.view);
  }
});

document.querySelector('.catalog-actions').addEventListener('keydown', event => {
  const currentButton = event.target.closest('.tab-btn');
  if (!currentButton) return;

  const buttons = [...document.querySelectorAll('.tab-btn')];
  const currentIndex = buttons.indexOf(currentButton);
  const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
  if (!direction) return;

  event.preventDefault();
  const nextButton = buttons[(currentIndex + direction + buttons.length) % buttons.length];
  toggleView(nextButton.dataset.view);
  nextButton.focus();
});

applyCouponBtn.addEventListener('click', applyCoupon);
checkoutBtn.addEventListener('click', checkout);
rerollBtn.addEventListener('click', rerollShop);
battleBtn.addEventListener('click', rollEncounter);
toggleAchievementsBtn.addEventListener('click', toggleAchievements);
startGameBtn.addEventListener('click', startGame);
endingContinueBtn.addEventListener('click', () => {
  advanceEndingScene();
});

couponInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    applyCoupon();
  }
});

generateShop();
renderCatalog();
renderInventory();
renderEncyclopedia();
updateWallet();
updateCartUI();
updateTeamPower();
checkAchievements();
setInterval(() => {
  state.wallet += getPassiveIncome();
  updateWallet();
  updateTeamPower();
  checkAchievements();
}, 2000);

setInterval(() => {
  if (state.kingMode) {
    state.wallet += 1000000;
    updateWallet();
    updateTeamPower();
    checkAchievements();
  }
}, 1000);

setInterval(() => {
  if (state.hatredMode) {
    state.wallet = Math.max(0, state.wallet - 100000);
    updateWallet();
    checkAchievements();
  }
}, 1000);
