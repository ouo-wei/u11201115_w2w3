const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Plugins.System.Cnds.OnLayoutStart,
		C3.Plugins.Sprite.Acts.StartAnim
	];
};
self.C3_JsPropNameTable = [
	{Gate: 0},
	{Flame: 0},
	{Flame2: 0}
];

self.InstanceType = {
	Gate: class extends self.ISpriteInstance {},
	Flame: class extends self.ISpriteInstance {},
	Flame2: class extends self.ISpriteInstance {}
}