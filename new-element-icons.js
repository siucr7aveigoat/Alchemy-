// Uses supplied images for matching element icons, removing flat backgrounds at runtime.
(() => {
  const files = [
    'Airplane.HEIC', 'Alarm Clock.HEIC', 'Algae.HEIC', 'Allergy.HEIC', 'Alligator.HEIC',
    'Ambulance.HEIC', 'Angler.JPEG', 'Ant.HEIC', 'Aquarium.HEIC', 'Archipelago .HEIC',
    'Armadillo .HEIC', 'Armor.HEIC', 'Ash.HEIC', 'Astronaut ice cream.HEIC', 'Astronaut.HEIC',
    'Atomic Bomb.HEIC', 'Avalanche.HEIC', 'Axe.HEIC', 'Bacon.HEIC', 'Baker.HEIC',
    'Bakery.HEIC', 'Banana bread.HEIC', 'Bandage.PNG', 'Bank.PNG', 'Barn.PNG', 'Bat.PNG',
    'Batman.PNG', 'Bbq.PNG', 'Beach.PNG', 'Beaver .JPG', 'Bee.JPG', 'Beehive.JPG', 'Beer.JPG',
    'Bicycle.JPG', 'Bird House.JPG', 'Bird.JPG', 'Blade.JPG', 'Blender.HEIC', 'Boat.HEIC',
    'Bone.PNG', 'Bonsai Tree.PNG', 'Book.PNG', 'Bread.PNG', 'Brick.PNG', 'Bridge.PNG',
    'Broom.PNG', 'Bullet.PNG', 'Bulletproof vest.PNG', 'Bus.HEIC', 'Butcher.PNG', 'Butter.PNG',
    'Butterfly.HEIC', 'Cactus.HEIC', 'Cake.PNG', 'Camel.PNG', 'Campfire.HEIC', 'Candle.PNG',
    'Candy Cane.HEIC', 'Cannon.PNG', 'Cape.PNG', 'Carbon Dioxide.PNG', 'Carrot.PNG', 'Cart.PNG'
  ];
  const newFiles = [
    'Cashmere.JPEG', 'Castle.JPEG', 'Cat.JPEG', 'Catnip.JPEG', 'Cauldron.JPEG', 'Caviar.JPEG',
    'Centaur.JPEG', 'Cereal.JPEG', 'Chain.JPEG', 'Chainsaw.JPEG', 'Chameleon.JPEG', 'Charcoal .JPEG',
    'Cheese.HEIC', 'Cheeseburger.HEIC', 'Chicken soup.HEIC', 'Chicken wing.HEIC', 'Chicken.HEIC',
    'Chimney.HEIC', 'Christmas Stocking.HEIC', 'Christmas tree.HEIC', 'Cigarette.HEIC', 'City.HEIC',
    'Clay.HEIC', 'Clock.HEIC', 'Cloud.HEIC', 'Coal.HEIC', 'Coconut Milk.HEIC', 'Coconut.HEIC',
    'Coffin.HEIC', 'Cold.HEIC', 'Computer Mouse.HEIC', 'Computer.HEIC', 'Confetti.HEIC',
    'Constellation.HEIC', 'Cookbook.HEIC', 'Cookie.HEIC', 'Corpse.HEIC', 'Cotton.HEIC', 'Cow.HEIC',
    'Crayon.HEIC', 'Crow.HEIC', 'Crown.HEIC', 'Crystal Ball.HEIC', 'Cuckoo.HEIC', 'Cyborg.HEIC',
    'Cyclist.HEIC', 'Dam.HEIC', 'Day.HEIC', 'Desert.HEIC', 'Dew.HEIC', 'Diamond.HEIC',
    'Dinosaur.HEIC', 'Doctor.HEIC', 'Dog House.HEIC', 'Dog.HEIC', 'Doge.HEIC',
    'Don Quixote.HEIC', 'Donut.HEIC', 'Double Rainbow.HEIC'
  ];
  const addedFiles = [
    ['Email', 'Image.jpeg'], ['Lava Lamp', 'Image (1).jpeg'], ['Lawn Mower', 'Image (2).jpeg'],
    ['Leaf', 'Image (3).jpeg'], ['Leather', 'Image (4).jpeg'], ['Lemonade', 'Image (5).jpeg'],
    ['Letter', 'Image (6).jpeg'], ['Library', 'Image (7).jpeg'], ['RollerCoaster', 'Image (8).jpeg']
  ];
  const replacementFiles = [
    ['Darth Vader', '2/0785dddf-bd5e-e014-424d-a4c42f5fae0e.jpeg'],
    ['Drunk', '2/4a95a1bc-bef3-39d7-c599-e38b0c24b607.jpeg'],
    ['Baker', '2/6b23653b-6bc0-4cc7-8c86-238c144e7706.jpeg'],
    ['Drone', '2/6e722e71-4ae6-a4c7-4ebf-cd2100c90589.jpeg'],
    ['Drum', '2/84f7fb60-7797-9424-3269-433478e039b2.jpeg'],
    ['Lemonade', '2/AB6705D9-86DA-4C70-B00C-3A6993C34A79.png'],
    ['Duck', 'elements to add now/F452409F-230D-4566-BE80-6FB6C6ED08BA.png'],
    ['Duckling', 'elements to add now/0DC799EC-A0B4-4929-A242-0CE8B61D0A83.png'],
    ['Dust', 'elements to add now/FC37701B-B3CC-4C21-86DC-64202E9EA4F4.png'],
    ['Dune', 'elements to add now/7F55EBC8-88B5-4BB6-9E1D-E527A1CD3666.png'],
    ['Dry Ice', 'elements to add now/0CFD996A-D31D-418D-AF57-EC42ADDEB49C.png'],
    ['Dynamite', 'elements to add now/31EFE31A-866E-42FD-BA35-290F7C0F246A.png'],
    ['Eagle', 'elements to add now/408F1581-AD34-4E02-8C3B-29C475B2459B.png'],
    ['Earth', 'elements to add now/E45947ED-7C85-440D-93C9-5079EAD8A9A8.png'],
    ['Eclipse', 'elements to add now/842D319C-EFA9-4276-A5CA-05A69F141A0C.png'],
    ['Egg Timer', 'elements to add now/94BE1FF7-EF26-4834-BCF5-F11D7E2BAABB.png'],
    ['Egg', 'elements to add now/87B41F88-22F0-47CB-BA73-1A504BE88A31.png'],
    ['Electric Car', 'elements to add now/494A5D5F-FEA3-4B06-9EB2-D78526565B9C.png'],
    ['Electric Eel', 'elements to add now/7FA15888-DCFB-4F2A-8807-5B772BE08E2E.png'],
    ['Electrician', 'elements to add now/75BCA5DA-200A-44F8-AC7A-E2D6B3AF75E2.png'],
    ['Electricity', 'elements to add now/C188E09D-2EE1-487D-AEB6-CC4DA7339CDA.png'],
    ['Energy', 'elements to add now/1182E0BA-A916-4FB2-9431-D7F09BE125BF.png'],
    ['Engineer', 'elements to add now/53C76877-AEB0-442A-BF89-086B9D22FDB3.png'],
    ['Eruption', 'elements to add now/7C105C7C-804F-4D8B-85C2-B361F93B3DE5.png'],
    ['Excalibur', 'elements to add now/5296F99F-0F1D-4D41-8BF6-6384B693C156.png'],
    ['Explosion', 'elements to add now/11037E40-5C13-4872-AE03-30DD7611BBBD.png'],
    ['Fabric', 'elements to add now/1E3A7DD6-1041-41E7-A163-DBDD94E871D3.png'],
    ['Fairy Tale', 'elements to add now/4820A43D-ED15-42AD-8A9F-00C3369FC4F8.png'],
    ['Family Tree', 'elements to add now/7C7ACB0C-8AB2-4D14-A5D0-3A9EA01C05C7.png'],
    ['Family', '3F/Family.PNG'],
    ['Farm', '3F/Farm.PNG'],
    ['Farmer', '3F/Farmer.PNG'],
    ['Faun', '3F/Faun.PNG'],
    ['Fence', '3F/Fence.PNG'],
    ['Field', '3F/Field.PNG'],
    ['Fire Extinguisher', '3F/Fire Extinguisher.PNG'],
    ['Firetruck', '3F/Fire truck.PNG'],
    ['Fireman', '3F/Fireman.PNG'],
    ['Fireplace', '3F/Fireplace.PNG'],
    ['Fireworks', '3F/Fireworks.PNG'],
    ['Fish and Chips', '3F/Fish and chips.PNG'],
    ['Fish', '3F/Fish.PNG'],
    ['Fishing Rod', '3F/Fishing Rod.PNG'],
    ['Flamethrower', '3F/Flamethrower .PNG'],
    ['Flashlight', '3F/Flashlight.PNG'],
    ['Flood', '3F/Flood.PNG'],
    ['Flour', '3F/Flour.PNG'],
    ['Flower', '3F/Flower.PNG'],
    ['Flute', '3F/Flute.PNG'],
    ['Flying Fish', '3F/Flying Fish.PNG'],
    ['Flying Squirrel', '3F/Flying Squirrel.PNG'],
    ['Fog', '3F/Fog.PNG'],
    ['Forest', '3F/Forest.PNG'],
    ['Fortune Cookie', '3F/Fortune Cookie.PNG'],
    ['Fossil', '3F/Fossil.PNG'],
    ['Fountain', '3F/Fountain.PNG'],
    ['Fox', '3F/Fox.PNG'],
    ['Frankenstein', '3F/Frankenstein.PNG'],
    ['French Fries', '3F/French Fries.PNG'],
    ['Fridge', '3F/Fridge.PNG'],
    ['Frog', '3F/Frog.PNG'],
    ['Fruit Tree', '3F/Fruit Tree.PNG'],
    ['Fruit', '3F/Fruit.PNG'],
    ['Galaxy', '3F/Galaxy.PNG'],
    ['Garden', '3F/Garden.PNG'],
    ['Gardener', 'Pena/Gardener.PNG'],
    ['Geyser', 'Pena/Geyser.PNG'],
    ['Ghost', 'Pena/Ghost.PNG'],
    ['Gift', 'Pena/Gift.PNG'],
    ['Gingerbread House', 'Pena/Gingerbread House.PNG'],
    ['Glacier', 'Pena/Glacier.PNG'],
    ['Glass', 'Pena/Glass.PNG'],
    ['Glasses', 'Pena/Glasses.PNG'],
    ['Gnome', 'Pena/Gnome.PNG'],
    ['Goat', 'Pena/Goat.PNG'],
    ['Godzilla', 'Pena/Godzilla.PNG'],
    ['Gold', 'Pena/Gold.PNG'],
    ['Golem', 'Pena/Golem.PNG'],
    ['Granite', 'Pena/Granite.PNG'],
    ['Grass', 'Pena/Grass.PNG'],
    ['Grave', 'Pena/Grave.PNG'],
    ['Gravestone', 'Pena/Gravestone.PNG'],
    ['Graveyard', 'Pena/Graveyard.PNG'],
    ['Greenhouse', 'Pena/Greenhouse.PNG'],
    ['Grenade', 'Pena/Grenade.PNG'],
    ['Grilled Cheese', 'Pena/Grilled Cheese.PNG'],
    ['Grim Reaper', 'Pena/Grim Reaper.PNG'],
    ['Gun', 'Pena/Gun.PNG'],
    ['Gunpowder', 'Pena/Gunpowder.PNG'],
    ['Hail', 'Pena/Hail.PNG'],
    ['Ham', 'Pena/Ham.PNG'],
    ['Hamburger', 'Pena/Hamburger.PNG'],
    ['Hammer', 'Pena/Hammer.PNG'],
    ['Hamster', 'Pena/Hamster.PNG'],
    ['Hard Roe', 'Pena/Hard Roe.PNG'],
    ['Harp', 'Pena/Harp.PNG'],
    ['Hay Bale', 'Pena/Hay Bale.PNG'],
    ['Hay', 'Pena/Hay.PNG'],
    ['Hedge', 'Pena/Hedge.PNG'],
    ['Helicopter', 'Pena/Helicopter.PNG'],
    ['Herb', 'Pena/Herb.PNG'],
    ['Hero', 'Pena/Hero.PNG'],
    ['Hippo', 'Pena/Hippo.PNG'],
    ['Honey', 'Pena/Honey.PNG'],
    ['Hospital', 'Pena/Hospital.PNG'],
    ['Hourglass', 'Pena/Hourglass.PNG'],
    ['House', 'Pena/House.PNG'],
    ['Horse', '2026/Horse.PNG'],
    ['Horseshoe', '2026/Horseshoe.PNG'],
    ['Human', '2026/Human.PNG'],
    ['Hummingbird', '2026/Hummingbird.PNG'],
    ['Hurricane', '2026/Hurricane.PNG'],
    ['Husky', '2026/Husky.PNG'],
    ['Ice Cream Truck', '2026/Ice Cream Truck.PNG'],
    ['Ice Cream', '2026/Ice cream.PNG'],
    ['Ice', '2026/Ice.PNG'],
    ['Iceberg', '2026/Iceberg.PNG'],
    ['Iced Tea', '2026/Iced Tea.PNG'],
    ['Idea', '2026/Idea.PNG'],
    ['Igloo', '2026/Igloo.PNG'],
    ['Internet', '2026/Internet.PNG'],
    ['Isle', '2026/Isle.PNG'],
    ['Ivy', '2026/Ivy.PNG'],
    ["Jack-O'-Lantern", '2026/Jack-o-lantern.PNG'],
    ['Jam', '2026/Jam.PNG'],
    ['Jedi', '2026/Jedi.PNG'],
    ['Jerky', '2026/Jerky.PNG'],
    ['Juice', '2026/Juice.PNG'],
    ['Keyboard Cat', '2026/Keyboard Cat.PNG'],
    ['Kite', '2026/Kite.PNG'],
    ['Knight', '2026/Knight.PNG'],
    ['Lake', 'night/Lake.PNG'],
    ['Lasso', 'night/Lasso.PNG'],
    ['Lava', 'night/Lava.PNG'],
    ['Light Bulb', 'night/Light Bulb.PNG'],
    ['Light', 'night/Light.PNG'],
    ['Lion', 'night/Lion.PNG'],
    ['Lizard', 'night/Lizard.PNG'],
    ['Log Cabin', 'night/Log Cabin.PNG'],
    ['Lumberjack', 'night/Lumberjack.PNG'],
    ['Mac and Cheese', 'night/Mac and cheese.PNG'],
    ['Mailman', 'night/Mailman.PNG'],
    ['Manatee', 'night/Manatee.PNG'],
    ['Marshmallows', 'night/Marshmallow.PNG'],
    ['Mayonnaise', 'night/Mayonnaise.PNG'],
    ['Meat', 'night/Meat.PNG'],
    ['Medusa', 'night/Medusa.PNG'],
    ['Mermaid', 'night/Mermaid.PNG'],
    ['Metal', 'night/Metal.PNG'],
    ['Meteor', 'night/Meteor.PNG'],
    ['Meteoroid', 'night/Meteoroid.PNG'],
    ['Microscope', 'night/Microscope.PNG'],
    ['Milk Shake', 'night/Milk Shake.PNG'],
    ['Milk', 'night/Milk.PNG'],
    ['Minotaur', 'night/Minotaur.PNG'],
    ['Mirror', 'night/Mirror.PNG'],
    ['Mold', 'night/Mold.PNG'],
    ['Monkey', 'night/Monkey.PNG'],
    ['Moon', 'night/Moon.PNG'],
    ['Moss', 'night/Moss.PNG'],
    ['Moth', 'night/Moth.PNG'],
    ['Motorcycle', 'night/Motorcycle.PNG'],
    ['Mountain Goat', 'night/Mountain goat.PNG'],
    ['Mountain Range', 'night/Mountain Range.PNG'],
    ['Mountain', 'night/Mountain.PNG'],
    ['Mouse', 'night/Mouse.PNG'],
    ['Mousetrap', 'night/Mousetrap.PNG'],
    ['Mud', 'night/Mud.PNG'],
    ['Mummy', 'night/Mummy.PNG'],
    ['Music', 'night/Music.PNG'],
    ['Narwhal', 'night/Narwhal.PNG'],
    ['Needle', 'night/Needle.PNG'],
    ['Nerd', 'night/Nerd.PNG'],
    ['Nessie', 'night/Nessie.PNG'],
    ['Nest', 'night/Nest.PNG'],
    ['Newspaper', 'night/Newspaper.PNG'],
    ['Night', 'night/Night.PNG'],
    ['Ninja Turtle', 'night/Ninja Turtle.PNG'],
    ['Ninja', 'night/Ninja.PNG'],
    ['Nut', 'night/Nut.PNG'],
    ['Oasis', 'night/Oasis.PNG'],
    ['Obsidian', 'night/Obsidian.PNG'],
    ['Ocean', 'night/Ocean.PNG'],
    ['Oil Lamp', 'night/Oil Lamp.PNG'],
    ['Oil', 'night/Oil.PNG'],
    ['Omelette', 'night/Omelette.PNG'],
    ['Orchard', 'night/Orchard.PNG'],
    ['Origami', 'night/Origami.PNG'],
    ['Ostrich', 'night/Ostrich.PNG'],
    ['Owl', 'night/Owl.PNG'],
    ['Paint', 'night/Paint.PNG'],
    ['Palm', 'night/Palm.PNG'],
    ['Paper Airplane', 'night/Paper Airplane.PNG'],
    ['Paper', 'night/Paper.PNG'],
    ['Lamp', 'day/Lamp.PNG'],
    ['Lighthouse', 'day/Lighthouse.PNG'],
    ['Lightsaber', 'day/Lightsaber.PNG'],
    ['Love', 'day/Love.PNG'],
    ['Monarch', 'day/Monarch.PNG'],
    ['Money', 'day/Money.PNG'],
    ['Optical Fiber', 'day/Optical Fiber.PNG'],
    ['Oxygen', 'day/Oxygen.JPG'],
    ['Ozone', 'day/Ozone.JPG'],
    ['Parachute', 'day/Parachute.JPG'],
    ['Parrot', '67/Parrot.PNG'],
    ['Pasta', '67/Pasta.PNG'],
    ['Peacock', '67/Peacock.PNG'],
    ['Pegasus', '67/Pegasus.PNG'],
    ['Pencil Sharpener', '67/Pencil Sharpener.PNG'],
    ['Pencil', '67/Pencil.PNG'],
    ['Penguin', '67/Penguin.PNG'],
    ['Penicillin', '67/Penicillin.PNG'],
    ['Perfume', '67/Perfume.PNG'],
    ['Petroleum', '67/Petroleum.PNG'],
    ['Phoenix', '67/Phoenix.PNG'],
    ['Picnic', '67/Picnic.PNG'],
    ['Pie', '67/Pie.PNG'],
    ['Pig', '67/Pig.PNG'],
    ['Pigeon', '67/Pigeon.PNG'],
    ['Piggy Bank', '67/Piggy Bank.PNG'],
    ['Pillow', '67/Pillow.PNG'],
    ['Pilot', '67/Pilot.PNG'],
    ['Pinocchio', '67/Pinocchio.PNG'],
    ['Pipe', '67/Pipe.PNG'],
    ['Piranha', '67/Piranha.PNG'],
    ['Pirate Ship', '67/Pirate Ship.PNG'],
    ['Pirate', '67/Pirate.PNG'],
    ['Pitchfork', '67/Pitchfork.PNG'],
    ['Pizza', '67/Pizza.PNG'],
    ['Planet', '67/Planet.PNG'],
    ['Plankton', '67/Plankton.PNG'],
    ['Plant', '67/Plant.PNG'],
    ['Platypus', '67/Platypus.PNG'],
    ['Pond', '67/Pond.PNG'],
    ['Popsicle', '67/Popsicle.PNG'],
    ['Pottery', '67/Pottery.PNG'],
    ['Pressure', '67/Pressure.PNG'],
    ['Printer', '67/Printer.PNG'],
    ['Prism', '67/Prism.PNG'],
    ['Pterodactyl', '67/Pterodactyl.PNG'],
    ['Puddle', '67/Puddle.PNG'],
    ['Pumpkin', '67/Pumpkin.PNG'],
    ['Pyramid', '67/Pyramid.PNG'],
    ['Quicksand', '67/Quick sand.PNG'],
    ['Rabbit', '67/Rabbit.PNG'],
    ['Rain', '67/Rain.PNG'],
    ['Rainbow', '67/Rainbow.PNG'],
    ['Rat', '67/Rat.PNG'],
    ['Recipe', '67/Recipe.PNG'],
    ['Reindeer', '67/Reindeer.PNG'],
    ['Ring', '67/Ring.PNG'],
    ['River', '67/River.PNG'],
    ['Robot', '67/Robot.PNG'],
    ['Rocket', '67/Rocket.PNG'],
    ['Roller Coaster', '67/Roller Coaster.PNG'],
    ['Roomba', '67/Roomba.PNG'],
    ['Rope', '67/Rope.PNG'],
    ['Rose', '67/Rose.PNG'],
    ['Ruins', '67/Ruins.PNG'],
    ['Ruler', '67/Ruler.PNG'],
    ['Rust', '67/Rust.PNG'],
    ['RV', '67/RV.PNG'],
    ['Saddle', '67/Saddle.PNG'],
    ['Safe', '67/Safe.PNG'],
    ['Sailboat', '67/Sailboat.PNG'],
    ['Sand', '67/Sand.PNG'],
    ['Sand Castle', '67/Sandcastle.PNG'],
    ['Sandpaper', '67/Sandpaper.PNG'],
    ['Sandstone', '67/Sandstone.PNG'],
    ['Sandwich', '67/Sandwich.PNG'],
    ['Sunglasses', '67/Sunglasses.PNG'],
    ['Sailor', 'to clean/sailor.PNG'],
    ['Salt', 'to clean/salt.PNG'],
    ['Sandstorm', 'to clean/sandstorm.HEIC']
  ];
  const apppFiles = [
    'Darth Vader.PNG', 'Gingerbread man.PNG', 'Horizon.PNG', 'Map.PNG', 'Mars.PNG',
    'Philosophy.PNG', 'Santa.PNG', 'Saturn.PNG', 'Scalpel.PNG', 'Scarecrow.PNG',
    'Scissors.PNG', 'Scorpion.PNG', 'Scythe.PNG', 'Sea.PNG', 'Seagull.PNG', 'Seahorse.PNG',
    'Seal.PNG', 'Seaplane.PNG', 'Seasickness.PNG', 'Seaweed.PNG', 'Sewing Machine.PNG',
    'Shark.PNG', 'Sheep.PNG', 'Sheet Music.PNG', 'Skyscraper .PNG', 'Smog.PNG',
    'Smoke signal.PNG', 'Smoke.PNG', 'Smoothie.PNG', 'Space.PNG', 'Steam.PNG',
    'Steamboat.PNG', 'Steel.PNG', 'Stone.PNG', 'Story.PNG', 'Sugar.PNG', 'Sundial.PNG',
    'Sunflower.PNG', 'Sunglasses.PNG', 'Super Nova.PNG', 'Surfer.PNG', 'Sushi.PNG',
    'Sweater.PNG', 'Swim Goggles.PNG', 'Swimmer.PNG', 'Sword.PNG', 'Swordfish.PNG',
    'TARDIS.PNG', 'Tank.PNG', 'Taser.PNG', 'Tea.PNG', 'Telescope.PNG', 'Tent.PNG',
    'The Doctor.PNG', 'The One Ring.PNG', 'Thread.PNG', 'Tide.PNG', 'Toast.PNG',
    'Tobacco.PNG', 'Tool.PNG', 'Toucan.PNG', 'Tractor.PNG', 'Train.PNG',
    'Treasure map .PNG', 'Treasure.PNG', 'Tree.PNG', 'Treehouse.PNG', 'Trojan Horse.PNG',
    'Tsunami.PNG', 'Tunnel.PNG', 'Turtle.PNG', 'Twilight.PNG', 'Tyrannosaurus Rex .PNG',
    'UFO.PNG', 'Umbrella.PNG', 'Unicorn.PNG', 'Universe.PNG', 'Vacuum Cleaner.PNG',
    'Vampire.PNG', 'Vase.PNG', 'Vegetable.PNG', 'Village.PNG', 'Vinegar.PNG', 'Volcano.PNG', 'Vulture.PNG',
    'Wall.PNG', 'Wallet.PNG', 'Wand.PNG', 'Warrior.PNG', 'Watch.PNG', 'Water Gun.PNG',
    'Water Lilly.PNG', 'Water Pipe.PNG', 'Waterfall.PNG', 'Waterwheel.PNG', 'Wave.PNG',
    'Wax.PNG', 'Web.PNG', 'Werewolf.PNG', 'Wheat.PNG', 'Wheel.PNG', 'Wild Animal.PNG',
    'Wild Boar.PNG', 'Wind Turbine.PNG', 'Wind.PNG', 'Windmill.PNG', 'Window.PNG',
    'Wine.PNG', 'Wire.PNG', 'Wolf.PNG', 'Wood.PNG', 'Wool.PNG', 'Wrapping paper.PNG',
    'Yak.PNG', 'Yeti.PNG', 'Yoda.HEIC', 'Yogurt.PNG'
  ];
  const normalize = value => value.toLowerCase().replace(/[^a-z0-9]/g, '');
  // Artwork from the "To edit" batch: flat white or black matte, softened a little wider.
  const editNames = new Set([
    'shuriken', 'sickness', 'skateboard', 'skigoggles', 'sky', 'sledge', 'sloth', 'snake',
    'snowglobe', 'snow', 'snowball', 'snowboard', 'snowman', 'snowmobile', 'soapbubble', 'soap',
    'soda', 'solarcell', 'solarsystem', 'sound', 'spacestation', 'spaceship', 'spaghetti', 'sphinx',
    'spider', 'sprinkles', 'squirrel', 'star', 'starfish', 'statue', 'steak', 'steamengine',
    'steelwool', 'stethoscope', 'storm', 'titanic', 'wagon', 'witch', 'wizard', 'woodpecker',
    'xray', 'zombie'
  ]);
  const symbolNames = new Map([...document.querySelectorAll('symbol')].map(symbol => [normalize(symbol.id), symbol.id]));
  const imageFiles = [
    ...files.map(file => [file, `Icons./${file}`]),
    ...newFiles.map(file => [file, `New Elements/${file}`]),
    ...addedFiles.map(([name, file]) => [`${name}.jpeg`, `1/${file}`]),
    ...replacementFiles.map(([name, src]) => [`${name}.${src.split('.').pop()}`, src]),
    ...apppFiles.map(file => [file, `Appp/${file}`]),
    ...[
      'Shuriken.PNG', 'Sickness.jpg', 'Skateboard.PNG', 'Ski Goggles.PNG', 'Sky.PNG',
      'Sledge.PNG', 'Sloth.PNG', 'Snake.PNG', 'Snow globe.PNG', 'Snow.PNG', 'Snowball.PNG',
      'Snowboard.jpg', 'Snowman.jpg', 'Snowmobile.PNG', 'Soap Bubble.PNG', 'Soap.PNG',
      'Soda.PNG', 'Solar Cell.PNG', 'Solar System.jpg', 'Sound.PNG', 'Space Station.PNG',
      'Spaceship.PNG', 'Spaghetti.PNG', 'Sphinx.PNG', 'Spider.PNG', 'Sprinkles.PNG',
      'Squirrel.PNG', 'Star.PNG', 'Starfish.PNG', 'Statue.jpg', 'Steak.PNG', 'Steam Engine.jpg',
      'Steel Wool.PNG', 'Stethoscope.PNG', 'Storm.PNG', 'Titanic.PNG', 'Wagon.PNG',
      'Witch.PNG', 'Wizard.PNG', 'Woodpecker.PNG', 'X-Ray.PNG', 'Zombie.PNG'
    ].map(file => [file, `To edit/${file}`])
  ];
  const images = Object.fromEntries(imageFiles.map(([file, src]) => {
    const stem = file.slice(0, file.lastIndexOf('.')).trim();
    const blackBackground = src.startsWith('New Elements/') || src.startsWith('1/') ||
      src.startsWith('day/') || src.startsWith('to clean/') ||
      (src.startsWith('2/') && src.toLowerCase().endsWith('.jpeg'));
    return [symbolNames.get(normalize(stem)), { src, blackBackground }];
  }).filter(([name]) => name));

  const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const image = new Image();
      image.onload = () => resolve(image);
      image.onerror = reject;
      image.src = src;
      if (image.complete && image.naturalWidth) resolve(image);
    });
  }

  function hasTransparentCorners(data, width, height) {
    let samples = 0;
    let transparent = 0;
    const pad = Math.min(12, Math.floor(Math.min(width, height) / 16));
    for (const [sx, sy] of [[0, 0], [width - pad, 0], [0, height - pad], [width - pad, height - pad]]) {
      for (let y = sy; y < sy + pad; y++) {
        for (let x = sx; x < sx + pad; x++) {
          samples++;
          if (data[(y * width + x) * 4 + 3] < 245) transparent++;
        }
      }
    }
    return samples > 0 && transparent / samples > .12;
  }

  function cornerBackground(data, width, height) {
    const pad = Math.min(24, Math.floor(Math.min(width, height) / 12));
    return [[0, 0], [width - pad, 0], [0, height - pad], [width - pad, height - pad]].map(([sx, sy]) => {
      const channels = [[], [], []];
      for (let y = sy; y < sy + pad; y += 2) {
        for (let x = sx; x < sx + pad; x += 2) {
          const i = (y * width + x) * 4;
          if (data[i + 3] > 245) {
            channels[0].push(data[i]);
            channels[1].push(data[i + 1]);
            channels[2].push(data[i + 2]);
          }
        }
      }
      return channels.map(values => {
        values.sort((a, b) => a - b);
        return values[Math.floor(values.length / 2)] || 0;
      });
    });
  }

  function backgroundAt(corners, x, y, width, height) {
    const tx = x / Math.max(1, width - 1), ty = y / Math.max(1, height - 1);
    return [0, 1, 2].map(channel => {
      const top = corners[0][channel] * (1 - tx) + corners[1][channel] * tx;
      const bottom = corners[2][channel] * (1 - tx) + corners[3][channel] * tx;
      return top * (1 - ty) + bottom * ty;
    });
  }

  function removeFlatBackground(data, width, height, name) {
    const bg = cornerBackground(data, width, height);
    const total = width * height;
    // Use softer thresholds for pale foregrounds and stronger keys for clear shadow halos.
    const thresholds = {
      Angler: 18, Beaver: 8, Blade: 8, AstronautIceCream: 8, Beer: 8, Baker: 8, Ambulance: 8,
      Butterfly: 12, Allergy: 30, Bakery: 24, Blender: 18, Boat: 30, Cactus: 24, AtomicBomb: 56, AlarmClock: 8
    };
    const threshold = thresholds[name] || 18;
    const thresholdSq = threshold * threshold;
    const mask = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;
    const closeToBackground = p => {
      const i = p * 4;
      const r = data[i], g = data[i + 1], b = data[i + 2];
      const x = p % width, y = Math.floor(p / width);
      if (name === 'Archipelago') return b > 70 && g > 70 && b - r > 24 && g - r > 18;
      const localBg = backgroundAt(bg, x, y, width, height);
      const dr = r - localBg[0], dg = g - localBg[1], db = b - localBg[2];
      const distanceSq = dr * dr + dg * dg + db * db;
      if (name === 'Allergy') return distanceSq <= thresholdSq && b >= g - 3 && g >= r - 3;
      if (name === 'Angler') {
        const spread = Math.max(r, g, b) - Math.min(r, g, b);
        const brightness = (r + g + b) / 3;
        const nx = x / width, ny = y / height;
        if (distanceSq <= thresholdSq && b - r >= Math.max(4, (localBg[2] - localBg[0]) * .55)) return true;
        return nx > .76 && ny > .7 && spread < 42 && brightness < 248 && distanceSq < 175 * 175;
      }
      // The plane's pale wing and tail highlights are warmer than the cool background; keep them.
      if (name === 'Airplane') return distanceSq <= thresholdSq && b - r >= 3;
      // The clock's white bells and handle are neutral while the backdrop is cooler; keep them.
      if (name === 'AlarmClock') return distanceSq <= thresholdSq && b - r >= 10;
      // Snow and beer foam are warmer than the cool backdrop as well.
      if (name === 'Avalanche') return distanceSq <= thresholdSq && b - r >= 8;
      if (name === 'Beer') return distanceSq <= thresholdSq && b - r >= 4;
      if (distanceSq <= thresholdSq) return true;

      const spread = Math.max(r, g, b) - Math.min(r, g, b);
      const brightness = (r + g + b) / 3;
      const nx = x / width, ny = y / height;
      if (name === 'Butterfly' && spread < 35 && brightness > 90 && distanceSq < 135 * 135) return true;
      if (name === 'Bakery' && ny > .69 && spread < 42 && brightness > 100 && distanceSq < 160 * 160) return true;
      if (name === 'Blender' && ny > .78 && spread < 45 && brightness > 120 && distanceSq < 160 * 160) return true;
      return false;
    };
    const add = p => {
      if (!mask[p] && data[p * 4 + 3] > 0 && closeToBackground(p)) {
        mask[p] = 1;
        queue[tail++] = p;
      }
    };

    for (let x = 0; x < width; x++) {
      add(x);
      add((height - 1) * width + x);
    }
    for (let y = 1; y < height - 1; y++) {
      add(y * width);
      add(y * width + width - 1);
    }

    while (head < tail) {
      const p = queue[head++];
      const x = p % width;
      if (x > 0) add(p - 1);
      if (x + 1 < width) add(p + 1);
      if (p >= width) add(p - width);
      if (p + width < total) add(p + width);
    }

    if (name === 'Angler') {
      for (let p = 0; p < total; p++) {
        if (!mask[p]) continue;
        const x = (p % width) / width, y = Math.floor(p / width) / height;
        const leftLeg = x > .445 && x < .52 && y > .68 &&
          (y < .91 || ((x - .483) / .037) ** 2 + ((y - .91) / .032) ** 2 <= 1);
        const rightLeg = x > .52 && x < .586 && y > .68 &&
          (y < .91 || ((x - .553) / .033) ** 2 + ((y - .91) / .032) ** 2 <= 1);
        if (leftLeg || rightLeg) mask[p] = 0;
      }
    }
    if (name === 'Cactus' || name === 'Angler' || name === 'Ant' || name === 'Armor' || name === 'Bicycle') {
      // These have background-coloured pockets closed off by legs, arms, the fishing line
      // or the wheel spokes, so the border fill cannot reach them.
      for (let p = 0; p < total; p++) {
        if (data[p * 4 + 3] > 0 && closeToBackground(p)) mask[p] = 1;
      }
    }
    const dropEnclosedPockets = minSize => {
      // Drop pockets of backdrop sealed off by the clock's handle, the bee's legs, the beer and
      // blender handles, without touching the smaller shading patches inside the artwork.
      const seen = new Uint8Array(total);
      const pocket = new Int32Array(total);
      for (let p = 0; p < total; p++) {
        if (mask[p] || seen[p] || !closeToBackground(p)) continue;
        seen[p] = 1;
        pocket[0] = p;
        let count = 1;
        for (let q = 0; q < count; q++) {
          const at = pocket[q], x = at % width;
          if (x > 0 && !mask[at - 1] && !seen[at - 1] && closeToBackground(at - 1)) { seen[at - 1] = 1; pocket[count++] = at - 1; }
          if (x + 1 < width && !mask[at + 1] && !seen[at + 1] && closeToBackground(at + 1)) { seen[at + 1] = 1; pocket[count++] = at + 1; }
          if (at >= width && !mask[at - width] && !seen[at - width] && closeToBackground(at - width)) { seen[at - width] = 1; pocket[count++] = at - width; }
          if (at + width < total && !mask[at + width] && !seen[at + width] && closeToBackground(at + width)) { seen[at + width] = 1; pocket[count++] = at + width; }
        }
        if (count >= minSize) for (let q = 0; q < count; q++) mask[pocket[q]] = 1;
      }
    };
    if (name === 'AlarmClock') {
      dropEnclosedPockets(4000);
      // Re-close hairline cuts the key makes through the chrome shading of the bells and handle.
      const close = [];
      for (let p = 0; p < total; p++) {
        if (!mask[p]) continue;
        const x = p % width, y = Math.floor(p / width);
        let up = false, down = false, left = false, right = false;
        for (let k = 1; k <= 6; k++) {
          if (!up && y - k >= 0 && !mask[p - k * width]) up = true;
          if (!down && y + k < height && !mask[p + k * width]) down = true;
          if (!left && x - k >= 0 && !mask[p - k]) left = true;
          if (!right && x + k < width && !mask[p + k]) right = true;
        }
        if (up && down || left && right) close.push(p);
      }
      for (const p of close) mask[p] = 0;
    }
    if (name === 'AtomicBomb') {
      // The pale pink and cream glow around the flames reads as leftover backdrop; key it out
      // while the yellow flames (blue around 40-100) stay.
      for (let p = 0; p < total; p++) {
        const i = p * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        if ((r + g + b) / 3 >= 185 && b >= 120) mask[p] = 1;
      }
    }
    if (name === 'Bee') dropEnclosedPockets(500);
    if (name === 'Beer') dropEnclosedPockets(5000);
    if (name === 'Blender') dropEnclosedPockets(100);
    if (name === 'Ambulance') {
      // The strip of ground shadow trapped between the wheels is cooler than the white panels above it.
      for (let p = 0; p < total; p++) {
        const i = p * 4;
        if (data[i + 3] === 0 || data[i + 2] - data[i] < 6) continue;
        const x = p % width, y = Math.floor(p / width);
        if (y < height * .65) continue;
        const localBg = backgroundAt(bg, x, y, width, height);
        const dr = data[i] - localBg[0], dg = data[i + 1] - localBg[1], db = data[i + 2] - localBg[2];
        if (dr * dr + dg * dg + db * db <= 22 * 22) mask[p] = 1;
      }
    }
    if (name === 'Angler' || name === 'Ambulance' || name === 'Bus') {
      for (let p = 0; p < total; p++) {
        const x = p % width, y = Math.floor(p / width);
        const nx = x / width, ny = y / height;
        const i = p * 4, r = data[i], g = data[i + 1], b = data[i + 2];
        const spread = Math.max(r, g, b) - Math.min(r, g, b);
        const brightness = (r + g + b) / 3;
        const localBg = backgroundAt(bg, x, y, width, height);
        const dr = r - localBg[0], dg = g - localBg[1], db = b - localBg[2];
        const distanceSq = dr * dr + dg * dg + db * db;
        const leftLeg = nx > .445 && nx < .52 && ny > .68 &&
          (ny < .91 || ((nx - .483) / .037) ** 2 + ((ny - .91) / .032) ** 2 <= 1);
        const rightLeg = nx > .52 && nx < .586 && ny > .68 &&
          (ny < .91 || ((nx - .553) / .033) ** 2 + ((ny - .91) / .032) ** 2 <= 1);
        const outsideFeet = ny > .88 && (nx > .62 || nx < .42);
        const beneathFeet = ny > .91 && nx > .34 && nx < .68 && !leftLeg && !rightLeg;
        const anglerShadow = name === 'Angler' && spread < 46 && distanceSq < 175 * 175 && (outsideFeet || beneathFeet);
        const leftWheel = ((nx - .25) / .075) ** 2 + ((ny - .663) / .066) ** 2 <= 1;
        const rightWheel = ((nx - .755) / .07) ** 2 + ((ny - .66) / .066) ** 2 <= 1;
        const wheelGroundShadow = (leftWheel || rightWheel) && brightness > 150 && spread < 75 &&
          distanceSq < 150 * 150;
        const ambulanceShadow = name === 'Ambulance' && ny > .69 && spread < 100 &&
          (!leftWheel && !rightWheel || wheelGroundShadow);
        const leftBusWheel = ((nx - .33) / .055) ** 2 + ((ny - .597) / .052) ** 2 <= 1;
        const rightBusWheel = ((nx - .765) / .055) ** 2 + ((ny - .597) / .052) ** 2 <= 1;
        const busWheelGroundShadow = (leftBusWheel || rightBusWheel) && brightness > 80;
        const busShadow = name === 'Bus' && ny > .6 && spread < 100 &&
          (!leftBusWheel && !rightBusWheel || busWheelGroundShadow);
        if (anglerShadow || ambulanceShadow || busShadow) mask[p] = 1;
      }
    }
    for (let p = 0; p < total; p++) {
      if (!mask[p]) continue;
      const i = p * 4;
      if (name === 'Allergy') {
        const x = p % width, y = Math.floor(p / width);
        const localBg = backgroundAt(bg, x, y, width, height);
        const greenSignal = (data[i + 1] - data[i]) - (localBg[1] - localBg[0]);
        const yellowSignal = (data[i] - data[i + 2]) - (localBg[0] - localBg[2]);
        const signal = Math.max(greenSignal, yellowSignal);
        if (signal > 4) {
          const alpha = clamp(signal / 32, .18, 1);
          for (let c = 0; c < 3; c++) data[i + c] = clamp((data[i + c] - localBg[c] * (1 - alpha)) / alpha, 0, 255);
          data[i + 3] = Math.round(data[i + 3] * alpha);
        } else data[i + 3] = 0;
      } else data[i + 3] = 0;
    }
    if (name === 'Archipelago') return;

    // Soften just the cut edge and un-matte its color to prevent a pale fringe.
    const edgeLimit = name === 'Angler' ? 18 : name === 'Allergy' ? 42 : name === 'Butterfly' ? 50 : name === 'Bus' ? 80 : 38;
    // Dark artwork keeps a bright antialiased rim unless it is un-matted against its own contrast.
    const localContrast = name === 'Ash' || name === 'AtomicBomb';
    // Avalanche's foot is the only part that blends into the backdrop; its snow is left alone.
    const footFrom = name === 'Avalanche' ? Math.floor(height * .82) * width : total;
    const toBg = localContrast || name === 'Beaver' || footFrom < total ? new Float32Array(total) : null;
    if (toBg) {
      for (let p = 0; p < total; p++) {
        if (mask[p] || data[p * 4 + 3] === 0) continue;
        const localBg = backgroundAt(bg, p % width, Math.floor(p / width), width, height);
        const dr = data[p * 4] - localBg[0], dg = data[p * 4 + 1] - localBg[1], db = data[p * 4 + 2] - localBg[2];
        toBg[p] = Math.sqrt(dr * dr + dg * dg + db * db);
      }
    }
    const fadeAgainstContrast = p => {
      const x = p % width, y = Math.floor(p / width);
      let edgeMax = edgeLimit;
      for (let dy = -3; dy <= 3; dy++) {
        for (let dx = -3; dx <= 3; dx++) {
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          const q = ny * width + nx;
          if (toBg[q] > edgeMax) edgeMax = toBg[q];
        }
      }
      const distance = toBg[p];
      if (distance >= edgeMax) return;
      const alpha = clamp((distance - 4) / (edgeMax - 4), .08, 1);
      const i = p * 4;
      const localBg = backgroundAt(bg, x, y, width, height);
      for (let c = 0; c < 3; c++) data[i + c] = clamp((data[i + c] - localBg[c] * (1 - alpha)) / alpha, 0, 255);
      data[i + 3] = Math.round(data[i + 3] * alpha);
    };
    if (localContrast) {
      for (let p = 0; p < total; p++) {
        if (mask[p] || data[p * 4 + 3] === 0) continue;
        fadeAgainstContrast(p);
      }
    } else {
      // The beaver's bottom and tail blends are pale rows only a pixel away from dark fur.
      const edgeReach = name === 'Beaver' ? 2 : 1;
      for (let p = 0; p < total; p++) {
        if (mask[p] || data[p * 4 + 3] === 0) continue;
        if (p >= footFrom) {
          // The foot of the mountain fades into the backdrop over several rows; fade it against
          // the rock's own contrast so no pale line is left along the base.
          fadeAgainstContrast(p);
          continue;
        }
        const x = p % width, edgeY = Math.floor(p / width);
        let touchesBackground = false;
        for (let dy = -edgeReach; dy <= edgeReach && !touchesBackground; dy++) {
          for (let dx = -edgeReach; dx <= edgeReach; dx++) {
            if (!dx && !dy) continue;
            const nx = x + dx, ny = edgeY + dy;
            if (nx >= 0 && nx < width && ny >= 0 && ny < height && mask[ny * width + nx]) {
              touchesBackground = true;
              break;
            }
          }
        }
        if (!touchesBackground) continue;
        if (name === 'Beaver' && toBg[p] < 150) {
          fadeAgainstContrast(p);
          continue;
        }
        const i = p * 4;
        const localBg = backgroundAt(bg, x, edgeY, width, height);
        const r = data[i] - localBg[0], g = data[i + 1] - localBg[1], b = data[i + 2] - localBg[2];
        const distance = Math.sqrt(r * r + g * g + b * b);
        if (distance >= edgeLimit) continue;
        const alpha = clamp((distance - 4) / (edgeLimit - 4), .08, 1);
        for (let c = 0; c < 3; c++) data[i + c] = clamp((data[i + c] - localBg[c] * (1 - alpha)) / alpha, 0, 255);
        data[i + 3] = Math.round(data[i + 3] * alpha);
      }
    }
  }

  function removeBlackBackground(data, width, height, name) {
    const bg = cornerBackground(data, width, height);
    const total = width * height;
    const normalizedName = normalize(name);
    const dayArtwork = ['lamp', 'lighthouse', 'lightsaber', 'love', 'monarch',
      'money', 'opticalfiber', 'oxygen', 'ozone', 'parachute'].includes(normalizedName);
    const sandstorm = normalizedName === 'sandstorm';
    if (dayArtwork || sandstorm) {
      // Recover translucent light from the black composite, including enclosed gaps.
      for (let p = 0; p < total; p++) {
        const i = p * 4, x = (p % width) / width, y = Math.floor(p / width) / height;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const peak = Math.max(r, g, b);
        const beam = name === 'Lighthouse' && x > .415 && y < .41 && peak < 95 && (x > .46 || y < .31);
        const cone = name === 'Lamp' && x > .5 && y > .47 && r > b;
        const neon = name === 'Lightsaber' && b > 1.32 * Math.max(r, g) && y < .75;
        // Sandstorm fades across the full brightness range. Unmix the black
        // backdrop continuously, without a color jump at mid-brightness.
        if (sandstorm) {
          const dust = clamp((peak - 5) / 250, 0, 1);
          data[i + 3] *= dust ** .84;
          if (dust) {
            const gain = (242 + 13 * dust) / peak;
            for (let c = 0; c < 3; c++) data[i + c] *= gain;
          }
          continue;
        }
        const glow = beam || cone || neon;
        const floor = glow ? 4 : 14;
        const ceiling = beam ? 75 : cone || neon ? 255 : 52;
        const alpha = clamp((peak - floor) / (ceiling - floor), 0, 1);
        data[i + 3] *= alpha;
        if (!alpha || alpha === 1) continue;
        const gain = glow ? 255 / peak : 1 / alpha;
        for (let c = 0; c < 3; c++) data[i + c] *= gain;
      }
      return;
    }
    // The new artwork's pale pieces sit close to a white matte, so the key stays tight for them.
    const threshold = ['coconut', 'cotton'].includes(normalizedName) ? 52
      : ['soap', 'snowball', 'shuriken'].includes(normalizedName) ? 7
      : ['snow', 'sprinkles', 'solarcell', 'soda', 'soapbubble'].includes(normalizedName) ? 9
      : normalizedName === 'snowglobe' ? 11
      : ['spaghetti', 'stethoscope', 'sound', 'soundwave'].includes(normalizedName) ? 12
      : ['star', 'sickness', 'spider'].includes(normalizedName) ? 14
      : normalizedName === 'steak' ? 22
      : 18;
    const thresholdSq = threshold * threshold;
    const mask = new Uint8Array(total);
    const queue = new Int32Array(total);
    let head = 0;
    let tail = 0;
    const closeToBackground = p => {
      const i = p * 4;
      const x = p % width, y = Math.floor(p / width);
      const localBg = backgroundAt(bg, x, y, width, height);
      const dr = data[i] - localBg[0], dg = data[i + 1] - localBg[1], db = data[i + 2] - localBg[2];
      return data[i + 3] > 0 && dr * dr + dg * dg + db * db <= thresholdSq;
    };
    const add = p => {
      if (!mask[p] && closeToBackground(p)) {
        mask[p] = 1;
        queue[tail++] = p;
      }
    };

    for (let x = 0; x < width; x++) {
      add(x);
      add((height - 1) * width + x);
    }
    for (let y = 1; y < height - 1; y++) {
      add(y * width);
      add(y * width + width - 1);
    }

    while (head < tail) {
      const p = queue[head++];
      const x = p % width, y = Math.floor(p / width);
      for (let dy = -1; dy <= 1; dy++) {
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height) add(ny * width + nx);
        }
      }
    }

    // Clear enclosed black gaps in open silhouettes without deleting small dark details elsewhere.
    const pocketThresholds = {
      chain: 700, cyclist: 700, donut: 700, doublerainbow: 700,
      cotton: 80, cuckoo: 100, dew: 1, donquixote: 1, chainsaw: 1,
      drone: 1, lawnmower: 1, rollercoaster: 1,
      shuriken: 40, sledge: 40, sloth: 40, skigoggles: 40, snowmobile: 50, snowball: 0,
      spacestation: 40, stethoscope: 20, wagon: 40, zombie: 40, titanic: 60, witch: 60
    };
    const pocketThreshold = pocketThresholds[normalizedName] || 0;
    const inPocketRegion = p => normalizedName !== 'donquixote' || Math.floor(p / width) >= height * .58;
    if (pocketThreshold) {
      const seen = new Uint8Array(total);
      const pocket = new Int32Array(total);
      for (let p = 0; p < total; p++) {
        if (mask[p] || seen[p] || !inPocketRegion(p) || !closeToBackground(p)) continue;
        seen[p] = 1;
        pocket[0] = p;
        let count = 1;
        for (let q = 0; q < count; q++) {
          const at = pocket[q], x = at % width, y = Math.floor(at / width);
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              if (!dx && !dy) continue;
              const nx = x + dx, ny = y + dy;
              if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
              const next = ny * width + nx;
              if (mask[next] || seen[next] || !inPocketRegion(next) || !closeToBackground(next)) continue;
              seen[next] = 1;
              pocket[count++] = next;
            }
          }
        }
        if (count >= pocketThreshold) for (let q = 0; q < count; q++) mask[pocket[q]] = 1;
      }
    }

    const source = new Uint8ClampedArray(data);
    for (let p = 0; p < total; p++) {
      const i = p * 4;
      if (mask[p]) {
        data[i + 3] = 0;
        continue;
      }
      const x = p % width, y = Math.floor(p / width);
      const reach = editNames.has(normalizedName) ? 2 : 1;
      let touchesBackground = false;
      for (let dy = -reach; dy <= reach && !touchesBackground; dy++) {
        for (let dx = -reach; dx <= reach; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = y + dy;
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && mask[ny * width + nx]) {
            touchesBackground = true;
            break;
          }
        }
      }
      if (!touchesBackground || source[i + 3] === 0) continue;

      const localBg = backgroundAt(bg, x, y, width, height);
      const pixel = [source[i] - localBg[0], source[i + 1] - localBg[1], source[i + 2] - localBg[2]];
      const distanceSq = pixel[0] * pixel[0] + pixel[1] * pixel[1] + pixel[2] * pixel[2];
      if (distanceSq >= 120 * 120) continue;

      let alpha = 0;
      let bestScore = -1;
      for (let dy = -2; dy <= 2; dy++) {
        for (let dx = -2; dx <= 2; dx++) {
          if (!dx && !dy) continue;
          const nx = x + dx, ny = y + dy;
          if (nx < 0 || nx >= width || ny < 0 || ny >= height) continue;
          const q = ny * width + nx, qi = q * 4;
          if (mask[q] || source[qi + 3] === 0) continue;
          const candidate = [source[qi] - localBg[0], source[qi + 1] - localBg[1], source[qi + 2] - localBg[2]];
          const candidateSq = candidate[0] * candidate[0] + candidate[1] * candidate[1] + candidate[2] * candidate[2];
          if (candidateSq < Math.max(28 * 28, distanceSq * 1.25)) continue;
          const dot = pixel[0] * candidate[0] + pixel[1] * candidate[1] + pixel[2] * candidate[2];
          const estimate = dot / candidateSq;
          const alignment = dot / Math.sqrt(distanceSq * candidateSq);
          if (alignment < .72 || estimate <= 0 || estimate >= 1) continue;
          const score = alignment - (dx * dx + dy * dy) * .012;
          if (score > bestScore) {
            bestScore = score;
            alpha = estimate;
          }
        }
      }
      if (!alpha) alpha = clamp((Math.sqrt(distanceSq) - 4) / 116, .06, 1);
      if (alpha >= .98) continue;
      for (let c = 0; c < 3; c++) data[i + c] = clamp((source[i + c] - localBg[c] * (1 - alpha)) / alpha, 0, 255);
      data[i + 3] = Math.round(source[i + 3] * alpha);
    }
    if (normalizedName === 'solarsystem') {
      // The sun's warm glow fades out over a wide gradient instead of ending at the matte line.
      for (let p = 0; p < total; p++) {
        const i = p * 4, alpha = data[i + 3];
        if (!alpha) continue;
        const r = source[i], g = source[i + 1], b = source[i + 2];
        const peak = Math.max(r, g, b);
        if (peak >= 130 || r + 6 < g || g + 6 < b || r - b < 10) continue;
        const scale = clamp((peak - 4) / 126, 0, 1);
        data[i + 3] = Math.round(alpha * scale);
        if (!scale) continue;
        for (let c = 0; c < 3; c++) data[i + c] = clamp(source[i + c] / scale, 0, 255);
      }
    }
  }

  function fadeDoubleRainbowEnds(context, size) {
    const pixels = context.getImageData(0, 0, size, size);
    const source = new Uint8ClampedArray(pixels.data);
    const endZone = (x, y) => (x < size * .51 && y > size * .64) ||
      (x > size * .74 && y > size * .22 && y < size * .61);
    const radius = 18;

    for (let y = 0; y < size; y++) {
      for (let x = 0; x < size; x++) {
        if (!endZone(x, y)) continue;
        const p = y * size + x, i = p * 4;
        if (source[i + 3] < 180) continue;
        const pixel = [source[i], source[i + 1], source[i + 2]];
        const pixelMax = Math.max(...pixel);
        const pixelSq = pixel[0] * pixel[0] + pixel[1] * pixel[1] + pixel[2] * pixel[2];
        if (pixelMax < 8) {
          pixels.data[i + 3] = 0;
          continue;
        }
        if (pixelMax > 205 || pixelSq === 0) continue;

        let alpha = 0;
        let bestScore = -1;
        for (let dy = -radius; dy <= radius; dy++) {
          for (let dx = -radius; dx <= radius; dx++) {
            const radiusSq = dx * dx + dy * dy;
            if (!radiusSq || radiusSq > radius * radius) continue;
            const nx = x + dx, ny = y + dy;
            if (nx < 0 || nx >= size || ny < 0 || ny >= size) continue;
            const qi = (ny * size + nx) * 4;
            if (source[qi + 3] < 220) continue;
            const candidate = [source[qi], source[qi + 1], source[qi + 2]];
            const candidateMax = Math.max(...candidate);
            const candidateSq = candidate[0] * candidate[0] + candidate[1] * candidate[1] + candidate[2] * candidate[2];
            if (candidateMax < Math.max(85, pixelMax * 1.25) || candidateSq < pixelSq * 1.35) continue;
            const dot = pixel[0] * candidate[0] + pixel[1] * candidate[1] + pixel[2] * candidate[2];
            const estimate = dot / candidateSq;
            const alignment = dot / Math.sqrt(pixelSq * candidateSq);
            if (alignment < .93 || estimate <= 0 || estimate >= .94) continue;
            const score = alignment + candidateMax / 255 * .08 - radiusSq * .0005;
            if (score > bestScore) {
              bestScore = score;
              alpha = estimate;
            }
          }
        }
        if (!alpha) alpha = clamp((pixelMax - 8) / 155, .05, .92);
        for (let c = 0; c < 3; c++) pixels.data[i + c] = clamp(source[i + c] / alpha, 0, 255);
        pixels.data[i + 3] = Math.round(source[i + 3] * alpha);
      }
    }
    context.putImageData(pixels, 0, 0);
  }

  function cleanDarkMatte(data, width, height, name) {
    const source = new Uint8ClampedArray(data);
    const [floor, limit] = name === 'Sailor' ? [18, 90] : [10, 72];
    for (let p = 0; p < width * height; p++) {
      const i = p * 4, alpha = source[i + 3];
      if (!alpha) continue;
      const r = source[i], g = source[i + 1], b = source[i + 2];
      const peak = Math.max(r, g, b), spread = peak - Math.min(r, g, b);
      if (peak >= limit || (peak > 42 && spread >= 55)) continue;
      const scale = clamp((peak - floor) / (limit - floor), 0, 1);
      data[i + 3] = Math.round(alpha * scale);
      if (!scale) continue;
      for (let c = 0; c < 3; c++) data[i + c] = clamp(source[i + c] / scale, 0, 255);
    }
  }

  function makeIconData(image, name, blackBackground = false) {
    const reduction = Math.min(1, 512 / Math.max(image.naturalWidth, image.naturalHeight));
    const width = Math.max(1, Math.round(image.naturalWidth * reduction));
    const height = Math.max(1, Math.round(image.naturalHeight * reduction));
    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const context = canvas.getContext('2d', { willReadFrequently: true });
    context.drawImage(image, 0, 0, width, height);
    const pixels = context.getImageData(0, 0, width, height);
    // Archipelago keeps its own sky-and-sea scene instead of being keyed out.
    if (images[name].src.startsWith('To edit/')) {
      // New artwork ships on a flat white or black matte; Sky and X-Ray keep theirs.
      const key = normalize(name);
      if (key === 'sky' || key === 'xray') return image.src;
      if (!hasTransparentCorners(pixels.data, width, height)) {
        const d = pixels.data;
        const dark = cornerBackground(d, width, height).filter(rgb => Math.max(...rgb) < 84).length >= 3;
        // The dark-matte edge reconstruction works on a white matte in inverted RGB.
        const invert = () => {
          for (let i = 0; i < d.length; i += 4) {
            for (let c = 0; c < 3; c++) d[i + c] = 255 - d[i + c];
          }
        };
        if (!dark) invert();
        removeBlackBackground(d, width, height, name);
        if (!dark) invert();
      }
    } else if (!hasTransparentCorners(pixels.data, width, height) && name !== 'Archipelago') {
      if (blackBackground) removeBlackBackground(pixels.data, width, height, name);
      else removeFlatBackground(pixels.data, width, height, name);
    }
    if (name === 'Sailor' || name === 'Salt') cleanDarkMatte(pixels.data, width, height, name);
    // Clear only the dark matte in the leg gaps, in source-relative coordinates.
    const gap = { Lumberjack: [510, 547, 450], Mailman: [277, 312, 450], Mummy: [372, 410, 451] }[name];
    if (gap) {
      const [leftEdge, rightEdge, start] = gap;
      for (let y = Math.round(start * height / 768); y < height; y++) {
        for (let x = Math.round(leftEdge * width / 768); x < rightEdge * width / 768; x++) {
          const i = (y * width + x) * 4;
          const brightness = Math.max(pixels.data[i], pixels.data[i + 1], pixels.data[i + 2]);
          pixels.data[i + 3] *= clamp((brightness - 82) / 46, 0, 1);
        }
      }
    }
    context.putImageData(pixels, 0, 0);

    const data = pixels.data;
    let left = width, top = height, right = -1, bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        if (data[(y * width + x) * 4 + 3] < 48) continue;
        left = Math.min(left, x);
        top = Math.min(top, y);
        right = Math.max(right, x);
        bottom = Math.max(bottom, y);
      }
    }
    if (right < left || bottom < top) return null;

    const cropWidth = right - left + 1;
    const cropHeight = bottom - top + 1;
    const outputSize = 256;
    const padding = 12;
    const scale = Math.min((outputSize - padding * 2) / cropWidth, (outputSize - padding * 2) / cropHeight);
    const drawWidth = cropWidth * scale;
    const drawHeight = cropHeight * scale;
    const output = document.createElement('canvas');
    output.width = outputSize;
    output.height = outputSize;
    const outputContext = output.getContext('2d', { willReadFrequently: true });
    outputContext.drawImage(canvas, left, top, cropWidth, cropHeight,
      (outputSize - drawWidth) / 2, (outputSize - drawHeight) / 2, drawWidth, drawHeight);

    if (normalize(name) === 'doublerainbow') fadeDoubleRainbowEnds(outputContext, outputSize);

    if (name === 'Bakery') {
      const outputPixels = outputContext.getImageData(0, 0, outputSize, outputSize);
      for (let y = 0; y < outputSize; y++) {
        for (let x = 0; x < outputSize; x++) {
          const i = (y * outputSize + x) * 4;
          if (outputPixels.data[i + 3] === 0) continue;
          const r = outputPixels.data[i], g = outputPixels.data[i + 1], b = outputPixels.data[i + 2];
          const spread = Math.max(r, g, b) - Math.min(r, g, b);
          const brightness = (r + g + b) / 3;
          const bakerySideShadow = x >= 222 && y >= 140 && y <= 178 && spread < 100 && brightness > 160 && b - r > 4;
          const bakeryGroundShadow = x >= 185 && y >= 205 && spread < 90 && brightness > 90 && b - r > 2;
          if (bakerySideShadow || bakeryGroundShadow) outputPixels.data[i + 3] = 0;
        }
      }
      outputContext.putImageData(outputPixels, 0, 0);
    }

    // Discard tiny, detached JPEG background flecks without trimming nearby artwork.
    if (name === 'Beaver' || name === 'Blade' || name === 'Angler' || name === 'Beer') {
      const outputPixels = outputContext.getImageData(0, 0, outputSize, outputSize);
      const labels = new Int32Array(outputSize * outputSize);
      const queue = new Int32Array(outputSize * outputSize);
      const components = [];
      for (let start = 0; start < labels.length; start++) {
        if (labels[start] || outputPixels.data[start * 4 + 3] === 0) continue;
        const id = components.length + 1;
        let head = 0, tail = 0;
        labels[start] = id;
        queue[tail++] = start;
        while (head < tail) {
          const point = queue[head++];
          const x = point % outputSize, y = Math.floor(point / outputSize);
          for (let dy = -1; dy <= 1; dy++) {
            for (let dx = -1; dx <= 1; dx++) {
              const nx = x + dx, ny = y + dy;
              if (nx < 0 || nx >= outputSize || ny < 0 || ny >= outputSize) continue;
              const next = ny * outputSize + nx;
              if (labels[next] || outputPixels.data[next * 4 + 3] === 0) continue;
              labels[next] = id;
              queue[tail++] = next;
            }
          }
        }
        components.push(Array.from(queue.subarray(0, tail)));
      }

      let main = 0;
      for (let i = 1; i < components.length; i++) {
        if (components[i].length > components[main].length) main = i;
      }
      for (let i = 0; i < components.length; i++) {
        const component = components[i];
        if (i === main || component.length > 16) continue;
        let nearArtwork = false;
        for (const point of component) {
          const x = point % outputSize, y = Math.floor(point / outputSize);
          for (let dy = -8; dy <= 8 && !nearArtwork; dy++) {
            for (let dx = -8; dx <= 8; dx++) {
              if (dx * dx + dy * dy > 64) continue;
              const nx = x + dx, ny = y + dy;
              if (nx >= 0 && nx < outputSize && ny >= 0 && ny < outputSize && labels[ny * outputSize + nx] === main + 1) {
                nearArtwork = true;
                break;
              }
            }
          }
          if (nearArtwork) break;
        }
        if (!nearArtwork || name === 'Angler' || name === 'Beer') {
          for (const point of component) outputPixels.data[point * 4 + 3] = 0;
        }
      }
      outputContext.putImageData(outputPixels, 0, 0);
    }

    return output.toDataURL('image/png');
  }

  const iconCacheName = 'alchemyplus-icons';
  // Bump when mapped artwork or image-processing rules change.
  const iconCacheVersion = 'v6';
  const iconCacheStore = 'processed-icons';

  function openIconCache() {
    if (!('indexedDB' in window)) return Promise.resolve(null);
    return new Promise(resolve => {
      let request;
      try {
        request = indexedDB.open(iconCacheName, 1);
      } catch (error) {
        resolve(null);
        return;
      }
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(iconCacheStore)) {
          db.createObjectStore(iconCacheStore, { keyPath: 'key' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => resolve(null);
      request.onblocked = () => resolve(null);
    });
  }

  function readIconCache(db, entries) {
    const cached = new Map();
    if (!db) return Promise.resolve(cached);
    return new Promise(resolve => {
      try {
        const tx = db.transaction(iconCacheStore, 'readonly');
        tx.oncomplete = tx.onabort = () => resolve(cached);
        const store = tx.objectStore(iconCacheStore);
        for (const [name] of entries) {
          const key = `${iconCacheVersion}:${name}`;
          const request = store.get(key);
          request.onsuccess = () => { if (request.result) cached.set(key, request.result.data); };
        }
      } catch (error) { resolve(cached); }
    });
  }

  function writeIconCache(db, records) {
    if (!db || !records.length) return Promise.resolve();
    return new Promise(resolve => {
      let transaction;
      try {
        transaction = db.transaction(iconCacheStore, 'readwrite');
        const store = transaction.objectStore(iconCacheStore);
        records.forEach(([name, data]) => store.put({ key: `${iconCacheVersion}:${name}`, data }));
      } catch (error) {
        resolve();
        return;
      }
      const done = () => resolve();
      transaction.oncomplete = done;
      transaction.onerror = done;
      transaction.onabort = done;
    });
  }

  function pruneIconCache(db) {
    try {
      const transaction = db.transaction(iconCacheStore, 'readwrite');
      const store = transaction.objectStore(iconCacheStore);
      const request = store.openCursor();
      request.onsuccess = () => {
        const cursor = request.result;
        if (!cursor) return;
        if (typeof cursor.key === 'string' && !cursor.key.startsWith(`${iconCacheVersion}:`)) cursor.delete();
        cursor.continue();
      };
    } catch (error) {}
  }

  function installIcon(name, data) {
    const art = `<image href="${data}" x="0" y="0" width="64" height="64" preserveAspectRatio="xMidYMid meet"/>`;
    SYM3D[name] = art;
    const symbol = document.getElementById(name);
    if (symbol && symbol.localName === 'symbol') symbol.innerHTML = art;
  }

  const catalog = Object.entries(images);
  const iconReadiness = window.alchemyIconReadiness || (window.alchemyIconReadiness = Object.create(null));
  const iconWork = new Map();
  const demandWork = new Map();
  const hasReadiness = name => Object.prototype.hasOwnProperty.call(iconReadiness, name);
  const reportReadiness = (name, success) => {
    iconReadiness[name] = success;
    window.dispatchEvent(new CustomEvent('alchemyplus:element-icon-ready', { detail: { name, success } }));
  };
  const unlocked = new Set(['Fire','Water','Earth','Air']);
  try {
    for (const name of JSON.parse(localStorage.getItem('alchemyplus') || '[]')) unlocked.add(name);
    for (const [name] of JSON.parse(localStorage.getItem('alchemyplus-table') || '[]')) unlocked.add(name);
  } catch (_) {}
  const startup = catalog.filter(([name]) => unlocked.has(name));
  const later = catalog.filter(([name]) => !unlocked.has(name));
  let prunedOnce = false;

  async function applyImages(allEntries, background = false) {
    if (!allEntries.length) return;
    const db = await openIconCache();
    if (db && !prunedOnce) {
      prunedOnce = true;
      pruneIconCache(db);
    }
    const cached = await readIconCache(db, allEntries);
    const pending = [];
    const entries = [];
    for (const [name, asset] of allEntries) {
      if (hasReadiness(name)) continue;
      const data = cached.get(`${iconCacheVersion}:${name}`);
      if (typeof data === 'string' && data.startsWith('data:image/png')) {
        installIcon(name, data);
        reportReadiness(name, true);
      } else entries.push([name, asset]);
    }
    let next = 0;
    async function worker() {
      while (next < entries.length) {
        const [name, asset] = entries[next++];
        if (hasReadiness(name)) continue;
        const running = iconWork.get(name);
        if (running) { await running; continue; }
        let settleWork;
        const work = new Promise(resolve => { settleWork = resolve; });
        iconWork.set(name, work);
        let success = false;
        try {
          const image = await loadImage(asset.src);
          const data = makeIconData(image, name, asset.blackBackground);
          image.src = '';
          if (!data) continue;
          installIcon(name, data);
          pending.push([name, data]);
          success = true;
        } catch (error) {
          console.error(`Could not prepare supplied image for ${name}:`, error);
        } finally {
          reportReadiness(name, success);
          settleWork(success);
          if (iconWork.get(name) === work) iconWork.delete(name);
        }
      }
    }
    if (background) await worker();
    else await Promise.all([worker(), worker()]);
    writeIconCache(db, pending).finally(() => { if (db) db.close(); });
  }

  window.prepareElementIcon = name => {
    if (hasReadiness(name)) return Promise.resolve(iconReadiness[name]);
    if (demandWork.has(name)) return demandWork.get(name);
    const asset = images[name];
    if (!asset) return Promise.resolve(false);
    const request = applyImages([[name, asset]]).then(
      () => hasReadiness(name) && iconReadiness[name] === true,
      () => false
    );
    demandWork.set(name, request);
    request.then(() => { if (demandWork.get(name) === request) demandWork.delete(name); },
      () => { if (demandWork.get(name) === request) demandWork.delete(name); });
    return request;
  };

  window.alchemyIconsLoaded = false;
  // Background pass keeps the main thread free: small batches, a short pause between them,
  // and nothing at all while the app is in the background.
  const waitForBreath = ms => new Promise(resolve => {
    if (document.hidden) {
      const onShow = () => { document.removeEventListener('visibilitychange', onShow); resolve(); };
      document.addEventListener('visibilitychange', onShow);
      return;
    }
    setTimeout(resolve, ms);
  });
  const finishIconLoad = () => {
    window.alchemyIconsLoaded = true;
    window.dispatchEvent(new Event('alchemyplus:icons-ready'));
    setTimeout(async () => {
      for (let i = 0; i < later.length; i += 4) {
        await applyImages(later.slice(i, i + 4), true);
        await waitForBreath(140);
      }
    }, 150);
  };
  window.alchemyIconsReady = applyImages(startup).then(finishIconLoad, error => {
    console.error('Could not prepare supplied element icons:', error);
    finishIconLoad();
  });
})();
