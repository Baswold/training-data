# ADVANCED PYTHON CODE EXAMPLES 🐍✨
# Comprehensive collection for training mini models 🤖📚

import random
import json
import datetime
from typing import List, Dict, Optional, Union
from dataclasses import dataclass
from enum import Enum
import asyncio
import aiohttp

# ============================================
# 1. OBJECT-ORIENTED PROGRAMMING 🏗️👑
# ============================================

class Animal:
    """Base class for all animals 🐾✨"""
    
    def __init__(self, name: str, species: str, age: int):
        self.name = name
        self.species = species
        self.age = age
        self.energy = 100
        self.happiness = 50
        
    def make_sound(self) -> str:
        """Each animal makes their own sound! 🔊"""
        return "Some generic animal sound"
    
    def sleep(self) -> str:
        """All animals need rest! 😴💤"""
        self.energy = min(100, self.energy + 30)
        return f"{self.name} is sleeping peacefully... 😴✨ Energy restored to {self.energy}!"
    
    def play(self) -> str:
        """Playing increases happiness! 🎮😊"""
        if self.energy < 20:
            return f"{self.name} is too tired to play! 😴 Let them sleep first! 💤"
        
        self.energy -= 20
        self.happiness = min(100, self.happiness + 25)
        return f"{self.name} is playing happily! 🎾😊 Happiness: {self.happiness}"
    
    def get_status(self) -> Dict[str, Union[str, int]]:
        """Get current status with emojis! 📊✨"""
        status_emoji = "😴" if self.energy < 30 else "😊" if self.happiness > 70 else "😐"
        
        return {
            "name": self.name,
            "species": self.species,
            "age": self.age,
            "energy": self.energy,
            "happiness": self.happiness,
            "mood": status_emoji,
            "status_message": f"{self.name} is feeling {status_emoji}!"
        }

class Dog(Animal):
    """A loyal and energetic dog! 🐕💕"""
    
    def __init__(self, name: str, breed: str, age: int):
        super().__init__(name, "Dog", age)
        self.breed = breed
        self.tricks_known = []
        self.favorite_toy = "tennis ball 🎾"
        
    def make_sound(self) -> str:
        excitement_level = "!" * min(5, self.happiness // 20)
        return f"Woof woof{excitement_level} 🐕🔊"
    
    def learn_trick(self, trick: str) -> str:
        """Dogs can learn new tricks! 🎪✨"""
        if trick.lower() in [t.lower() for t in self.tricks_known]:
            return f"{self.name} already knows {trick}! 🤔 Maybe try a new one? 💡"
        
        self.tricks_known.append(trick)
        self.happiness = min(100, self.happiness + 15)
        return f"🎉 {self.name} learned {trick}! Good dog! 🐕⭐ Tricks known: {len(self.tricks_known)}"
    
    def perform_trick(self, trick: str) -> str:
        """Perform a learned trick! 🎪🌟"""
        if trick not in self.tricks_known:
            return f"{self.name} doesn't know {trick} yet! 🤔 Use learn_trick() first! 📚"
        
        if self.energy < 10:
            return f"{self.name} is too tired to perform tricks! 😴 Let them rest! 💤"
            
        self.energy -= 10
        trick_emojis = {
            "sit": "🪑", "roll over": "🔄", "shake": "🤝", 
            "play dead": "💀", "fetch": "🎾", "dance": "💃"
        }
        emoji = trick_emojis.get(trick.lower(), "⭐")
        
        return f"{self.name} performs {trick}! {emoji}✨ *gets treat* 🦴😋"

class Cat(Animal):
    """An independent and mysterious cat! 🐱✨"""
    
    def __init__(self, name: str, color: str, age: int):
        super().__init__(name, "Cat", age)
        self.color = color
        self.mood = "curious"
        self.favorite_spot = "sunny windowsill ☀️🪟"
        
    def make_sound(self) -> str:
        if self.happiness > 70:
            return "Purrrr... 😻💕"
        elif self.happiness < 30:
            return "Hissss! 😾💢"
        else:
            return "Meow 🐱"
    
    def knock_things_over(self) -> str:
        """Cats love to knock things off tables! 🐱➡️📱💥"""
        items = ["pen 🖊️", "cup ☕", "phone 📱", "book 📚", "plant 🪴"]
        item = random.choice(items)
        
        self.happiness += random.randint(5, 15)  # Cats enjoy chaos! 😈
        return f"{self.name} knocked over a {item}! 💥 *acts innocent* 😇"
    
    def hunt(self, prey: str = "dust bunny") -> str:
        """Cats are natural hunters! 🏹🐱"""
        if self.energy < 15:
            return f"{self.name} is too sleepy to hunt! 😴 Currently dreaming of {prey}..."
            
        self.energy -= 15
        success = random.choice([True, False])
        
        if success:
            self.happiness += 20
            return f"🎯 {self.name} successfully caught the {prey}! *proud cat swagger* 😎🐱"
        else:
            return f"{self.name} missed the {prey}... 😾 *plots revenge* 💭"

# ============================================
# 2. DATA STRUCTURES & ALGORITHMS 📊🧠
# ============================================

class EmojiHashMap:
    """A hash map that uses emojis as visual indicators! 📊😊"""
    
    def __init__(self, size: int = 10):
        self.size = size
        self.buckets = [[] for _ in range(size)]
        self.count = 0
        
    def _hash(self, key: str) -> int:
        """Simple hash function with emoji feedback! 🔢✨"""
        hash_value = sum(ord(char) for char in str(key)) % self.size
        return hash_value
    
    def put(self, key: str, value: any) -> str:
        """Insert key-value pair with fun feedback! 📥✨"""
        index = self._hash(key)
        bucket = self.buckets[index]
        
        # Check if key already exists
        for i, (k, v) in enumerate(bucket):
            if k == key:
                bucket[i] = (key, value)
                return f"🔄 Updated {key} with new value! ✨"
        
        # Add new key-value pair
        bucket.append((key, value))
        self.count += 1
        
        load_factor = self.count / self.size
        if load_factor > 0.7:
            emoji_warning = "⚠️"
        else:
            emoji_warning = "✅"
            
        return f"📥 Added {key} to bucket {index}! {emoji_warning} Load factor: {load_factor:.2f}"
    
    def get(self, key: str) -> tuple:
        """Retrieve value with emoji status! 📤🔍"""
        index = self._hash(key)
        bucket = self.buckets[index]
        
        for k, v in bucket:
            if k == key:
                return f"✅ Found {key}!", v
        
        return f"❌ {key} not found! 🔍", None
    
    def remove(self, key: str) -> str:
        """Remove key-value pair! 🗑️✨"""
        index = self._hash(key)
        bucket = self.buckets[index]
        
        for i, (k, v) in enumerate(bucket):
            if k == key:
                removed_value = bucket.pop(i)
                self.count -= 1
                return f"🗑️ Removed {key} (was: {removed_value[1]}) ✅"
        
        return f"❌ Can't remove {key} - not found! 🔍"
    
    def display_structure(self) -> str:
        """Visual representation of the hash map! 📊👀"""
        result = "🗂️ EmojiHashMap Structure:\n"
        result += "=" * 30 + "\n"
        
        for i, bucket in enumerate(self.buckets):
            bucket_emoji = "📦" if bucket else "📭"
            result += f"Bucket {i:2d} {bucket_emoji}: "
            
            if bucket:
                items = [f"{k}→{v}" for k, v in bucket]
                result += " | ".join(items)
            else:
                result += "(empty)"
            result += "\n"
        
        result += f"\n📊 Total items: {self.count} | Load factor: {self.count/self.size:.2f}"
        return result

class EmojiStack:
    """A stack data structure with emoji visualization! 📚⬆️"""
    
    def __init__(self):
        self.items = []
        self.max_display_height = 5
    
    def push(self, item: any) -> str:
        """Push item onto stack! ⬆️📚"""
        self.items.append(item)
        height_emoji = "📚" * min(len(self.items), 5)
        return f"⬆️ Pushed {item} onto stack! {height_emoji} Height: {len(self.items)}"
    
    def pop(self) -> tuple:
        """Pop item from stack! ⬇️📖"""
        if self.is_empty():
            return "❌ Stack is empty! Can't pop! 📭", None
        
        item = self.items.pop()
        height_emoji = "📚" * min(len(self.items), 5) if self.items else "📭"
        return f"⬇️ Popped {item} from stack! {height_emoji} Height: {len(self.items)}", item
    
    def peek(self) -> tuple:
        """Look at top item without removing! 👀📖"""
        if self.is_empty():
            return "❌ Stack is empty! Nothing to peek! 📭", None
        
        return f"👀 Top item: {self.items[-1]} 📖", self.items[-1]
    
    def is_empty(self) -> bool:
        """Check if stack is empty! 📭❓"""
        return len(self.items) == 0
    
    def size(self) -> int:
        """Get stack size! 📏📚"""
        return len(self.items)
    
    def visualize(self) -> str:
        """ASCII art visualization of the stack! 🎨📚"""
        if self.is_empty():
            return "📭 Empty Stack!\n" + "─" * 10 + "\n|  EMPTY   |\n" + "─" * 10
        
        result = f"📚 Stack (Height: {len(self.items)}):\n"
        result += "┌" + "─" * 10 + "┐\n"
        
        # Show top items (limit display for readability)
        display_items = self.items[-self.max_display_height:] if len(self.items) > self.max_display_height else self.items
        
        for item in reversed(display_items):
            item_str = str(item)[:8]  # Limit width
            result += f"│ {item_str:8} │ ← {'TOP' if item == self.items[-1] else ''}\n"
        
        if len(self.items) > self.max_display_height:
            result += f"│   ...    │ ({len(self.items) - self.max_display_height} more)\n"
        
        result += "└" + "─" * 10 + "┘"
        return result

# Binary Search Tree with Emojis! 🌳🔍
class TreeNode:
    """A node in our emoji binary search tree! 🌿✨"""
    
    def __init__(self, value: int, emoji: str = "🌿"):
        self.value = value
        self.emoji = emoji
        self.left = None
        self.right = None
        
    def __str__(self):
        return f"{self.emoji}{self.value}"

class EmojiBinarySearchTree:
    """Binary Search Tree with emoji visualization! 🌳🔍"""
    
    def __init__(self):
        self.root = None
        self.size = 0
        
    def insert(self, value: int, emoji: str = "🌿") -> str:
        """Insert value with emoji! 🌱➡️🌳"""
        if self.root is None:
            self.root = TreeNode(value, emoji)
            self.size += 1
            return f"🌱 Created root with {emoji}{value}! Tree started! ✨"
        
        result = self._insert_recursive(self.root, value, emoji)
        return result
    
    def _insert_recursive(self, node: TreeNode, value: int, emoji: str) -> str:
        """Recursive insertion helper! 🔄🌿"""
        if value < node.value:
            if node.left is None:
                node.left = TreeNode(value, emoji)
                self.size += 1
                return f"🌿 Added {emoji}{value} to the left of {node}! ⬅️✨"
            else:
                return self._insert_recursive(node.left, value, emoji)
        elif value > node.value:
            if node.right is None:
                node.right = TreeNode(value, emoji)
                self.size += 1
                return f"🌿 Added {emoji}{value} to the right of {node}! ➡️✨"
            else:
                return self._insert_recursive(node.right, value, emoji)
        else:
            return f"🔄 {emoji}{value} already exists! No duplicates allowed! ❌"
    
    def search(self, value: int) -> str:
        """Search for value in tree! 🔍🌳"""
        result, path = self._search_recursive(self.root, value, [])
        if result:
            path_str = " → ".join(path)
            return f"✅ Found {value}! Path: {path_str} 🎯"
        else:
            path_str = " → ".join(path) if path else "🌳"
            return f"❌ {value} not found! Searched path: {path_str} 🔍"
    
    def _search_recursive(self, node: TreeNode, value: int, path: List[str]) -> tuple:
        """Recursive search helper! 🔄🔍"""
        if node is None:
            return False, path
        
        path.append(str(node))
        
        if value == node.value:
            return True, path
        elif value < node.value:
            return self._search_recursive(node.left, value, path)
        else:
            return self._search_recursive(node.right, value, path)
    
    def inorder_traversal(self) -> str:
        """In-order traversal (sorted order)! 📈🌳"""
        result = []
        self._inorder_recursive(self.root, result)
        return f"📈 In-order traversal: {' → '.join(result)} (sorted! ✨)"
    
    def _inorder_recursive(self, node: TreeNode, result: List[str]):
        """Recursive in-order helper! 🔄📈"""
        if node:
            self._inorder_recursive(node.left, result)
            result.append(str(node))
            self._inorder_recursive(node.right, result)

# ============================================
# 3. ASYNC PROGRAMMING & APIs 🌐⚡
# ============================================

class EmojiWeatherAPI:
    """Simulated weather API with emoji responses! 🌤️📡"""
    
    def __init__(self):
        self.weather_data = {
            "New York": {"temp": 22, "condition": "sunny", "emoji": "☀️"},
            "London": {"temp": 15, "condition": "rainy", "emoji": "🌧️"},
            "Tokyo": {"temp": 28, "condition": "cloudy", "emoji": "☁️"},
            "Sydney": {"temp": 18, "condition": "windy", "emoji": "💨"},
            "Paris": {"temp": 20, "condition": "partly cloudy", "emoji": "⛅"},
        }
    
    async def get_weather(self, city: str) -> Dict[str, Union[str, int]]:
        """Async weather fetching with random delay! ⏰🌤️"""
        # Simulate network delay
        await asyncio.sleep(random.uniform(0.5, 2.0))
        
        if city not in self.weather_data:
            return {
                "city": city,
                "error": f"❌ Weather data for {city} not found! 🔍",
                "emoji": "❓",
                "suggestions": list(self.weather_data.keys())
            }
        
        weather = self.weather_data[city].copy()
        weather["city"] = city
        weather["timestamp"] = datetime.datetime.now().isoformat()
        weather["message"] = f"{weather['emoji']} {city}: {weather['temp']}°C, {weather['condition']} ✨"
        
        return weather
    
    async def get_multiple_cities_weather(self, cities: List[str]) -> List[Dict]:
        """Fetch weather for multiple cities concurrently! 🌍⚡"""
        tasks = [self.get_weather(city) for city in cities]
        results = await asyncio.gather(*tasks)
        
        summary = {
            "total_cities": len(cities),
            "successful_requests": sum(1 for r in results if "error" not in r),
            "timestamp": datetime.datetime.now().isoformat(),
            "emoji_summary": "🌍✨"
        }
        
        return {"summary": summary, "weather_data": results}

async def weather_dashboard_demo():
    """Demo of async weather fetching! 🌤️📊"""
    print("🌤️ Starting Weather Dashboard Demo! 📊\n")
    
    api = EmojiWeatherAPI()
    cities = ["New York", "London", "Tokyo", "Mars", "Paris"]  # Mars will cause an error!
    
    print(f"🔍 Fetching weather for: {', '.join(cities)}")
    print("⏰ Please wait... (simulating network delays)\n")
    
    result = await api.get_multiple_cities_weather(cities)
    
    print("📊 WEATHER DASHBOARD RESULTS:")
    print("=" * 40)
    print(f"🌍 Cities checked: {result['summary']['total_cities']}")
    print(f"✅ Successful: {result['summary']['successful_requests']}")
    print(f"⏰ Timestamp: {result['summary']['timestamp']}")
    print("\n🌤️ Individual City Reports:")
    
    for weather in result["weather_data"]:
        if "error" in weather:
            print(f"  ❌ {weather['city']}: {weather['error']}")
            print(f"     💡 Try: {', '.join(weather['suggestions'])}")
        else:
            print(f"  {weather['message']}")
    
    print(f"\n{result['summary']['emoji_summary']} Dashboard complete!")

# ============================================
# 4. DESIGN PATTERNS 🏗️🎨
# ============================================

from abc import ABC, abstractmethod
from typing import Protocol

# Observer Pattern with Emojis! 👀📢
class NewsSubscriber(Protocol):
    """Protocol for news subscribers! 📰👥"""
    def update(self, news: str, category: str) -> None: ...

class EmojiNewsAgency:
    """News agency that notifies subscribers with emojis! 📰📢"""
    
    def __init__(self, name: str):
        self.name = name
        self.subscribers: List[NewsSubscriber] = []
        self.latest_news = {}
        
    def subscribe(self, subscriber: NewsSubscriber) -> str:
        """Add a subscriber! 📝✅"""
        self.subscribers.append(subscriber)
        return f"📝 {subscriber.name} subscribed to {self.name}! 🎉 Total subscribers: {len(self.subscribers)}"
    
    def unsubscribe(self, subscriber: NewsSubscriber) -> str:
        """Remove a subscriber! 📝❌"""
        if subscriber in self.subscribers:
            self.subscribers.remove(subscriber)
            return f"📝 {subscriber.name} unsubscribed from {self.name}! 👋 Remaining: {len(self.subscribers)}"
        return f"❌ {subscriber.name} was not subscribed! 🤔"
    
    def publish_news(self, news: str, category: str = "general") -> str:
        """Publish news to all subscribers! 📢✨"""
        category_emojis = {
            "tech": "💻", "sports": "⚽", "weather": "🌤️", 
            "entertainment": "🎬", "general": "📰", "breaking": "🚨"
        }
        
        emoji = category_emojis.get(category, "📰")
        formatted_news = f"{emoji} {news}"
        self.latest_news[category] = formatted_news
        
        # Notify all subscribers
        notification_count = 0
        for subscriber in self.subscribers:
            subscriber.update(formatted_news, category)
            notification_count += 1
        
        return f"📢 Published to {notification_count} subscribers: {formatted_news} ✨"

class NewsReader:
    """A news reader that receives updates! 👤📱"""
    
    def __init__(self, name: str, interests: List[str] = None):
        self.name = name
        self.interests = interests or ["general"]
        self.received_news = []
        
    def update(self, news: str, category: str) -> None:
        """Receive news update! 📱💌"""
        if category in self.interests:
            self.received_news.append({
                "news": news,
                "category": category,
                "timestamp": datetime.datetime.now().isoformat(),
                "status": "📱 Received and interested!"
            })
            print(f"📱 {self.name} received: {news}")
        else:
            print(f"🔇 {self.name} filtered out {category} news (not interested)")
    
    def get_news_summary(self) -> str:
        """Get summary of received news! 📊📰"""
        if not self.received_news:
            return f"📭 {self.name} has no news yet! Subscribe to an agency! 📝"
        
        summary = f"📊 {self.name}'s News Summary:\n"
        summary += f"📰 Total articles: {len(self.received_news)}\n"
        summary += f"🎯 Interests: {', '.join(self.interests)}\n\n"
        
        for i, article in enumerate(self.received_news[-5:], 1):  # Show last 5
            summary += f"{i}. {article['news']} ({article['timestamp'][:16]})\n"
        
        if len(self.received_news) > 5:
            summary += f"... and {len(self.received_news) - 5} more! 📚"
        
        return summary

# Factory Pattern with Emoji Characters! 🏭🎭
class EmojiCharacter(ABC):
    """Abstract base class for emoji characters! 🎭✨"""
    
    def __init__(self, name: str, emoji: str):
        self.name = name
        self.emoji = emoji
        self.level = 1
        self.experience = 0
        
    @abstractmethod
    def special_ability(self) -> str:
        """Each character has a unique ability! ⚡🌟"""
        pass
    
    @abstractmethod
    def get_stats(self) -> Dict[str, int]:
        """Get character statistics! 📊⚡"""
        pass
    
    def level_up(self) -> str:
        """Level up the character! 📈⭐"""
        self.level += 1
        self.experience = 0
        return f"🎉 {self.name} {self.emoji} leveled up to level {self.level}! ⭐"

class WarriorEmoji(EmojiCharacter):
    """A brave warrior emoji! ⚔️🛡️"""
    
    def __init__(self, name: str):
        super().__init__(name, "⚔️")
        self.strength = 10
        self.defense = 8
        self.health = 100
        
    def special_ability(self) -> str:
        """Warrior's battle cry! ⚔️🔥"""
        damage = self.strength * self.level
        return f"⚔️ {self.name} uses BATTLE CRY! Deals {damage} damage! 💥"
    
    def get_stats(self) -> Dict[str, int]:
        """Get warrior stats! 📊⚔️"""
        return {
            "strength": self.strength + self.level * 2,
            "defense": self.defense + self.level,
            "health": self.health + self.level * 10,
            "level": self.level
        }

class MageEmoji(EmojiCharacter):
    """A mystical mage emoji! 🧙‍♂️✨"""
    
    def __init__(self, name: str):
        super().__init__(name, "🧙‍♂️")
        self.magic_power = 12
        self.mana = 80
        self.wisdom = 9
        
    def special_ability(self) -> str:
        """Mage's magical spell! ✨🔮"""
        spell_power = self.magic_power * self.level
        return f"✨ {self.name} casts FIREBALL! Magic damage: {spell_power}! 🔥"
    
    def get_stats(self) -> Dict[str, int]:
        """Get mage stats! 📊🧙‍♂️"""
        return {
            "magic_power": self.magic_power + self.level * 3,
            "mana": self.mana + self.level * 5,
            "wisdom": self.wisdom + self.level,
            "level": self.level
        }

class HealerEmoji(EmojiCharacter):
    """A caring healer emoji! 💖⚕️"""
    
    def __init__(self, name: str):
        super().__init__(name, "💖")
        self.healing_power = 8
        self.compassion = 15
        self.support_skills = 10
        
    def special_ability(self) -> str:
        """Healer's restoration spell! 💖✨"""
        heal_amount = self.healing_power * self.level
        return f"💖 {self.name} casts HEAL! Restores {heal_amount} HP to all allies! ✨"
    
    def get_stats(self) -> Dict[str, int]:
        """Get healer stats! 📊💖"""
        return {
            "healing_power": self.healing_power + self.level * 2,
            "compassion": self.compassion + self.level,
            "support_skills": self.support_skills + self.level,
            "level": self.level
        }

class EmojiCharacterFactory:
    """Factory for creating emoji characters! 🏭🎭"""
    
    @staticmethod
    def create_character(character_type: str, name: str) -> EmojiCharacter:
        """Create character based on type! 🏭✨"""
        character_types = {
            "warrior": WarriorEmoji,
            "mage": MageEmoji,
            "healer": HealerEmoji
        }
        
        if character_type.lower() not in character_types:
            available = ", ".join(character_types.keys())
            raise ValueError(f"❌ Unknown character type: {character_type}! Available: {available}")
        
        character_class = character_types[character_type.lower()]
        return character_class(name)
    
    @staticmethod
    def create_random_character(name: str) -> EmojiCharacter:
        """Create a random character! 🎲✨"""
        character_type = random.choice(["warrior", "mage", "healer"])
        return EmojiCharacterFactory.create_character(character_type, name)
    
    @staticmethod
    def create_party(size: int = 3) -> List[EmojiCharacter]:
        """Create a party of random characters! 👥🎭"""
        party = []
        for i in range(size):
            name = f"Hero{i+1}"
            character = EmojiCharacterFactory.create_random_character(name)
            party.append(character)
        
        return party

# ============================================
# 5. FUNCTIONAL PROGRAMMING 🧩✨
# ============================================

from functools import reduce, partial
from itertools import chain, combinations

def emoji_map_function(func, emoji_list: List[str]) -> List[str]:
    """Apply function to emoji list with feedback! 🗺️➡️📝"""
    result = list(map(func, emoji_list))
    return result

def emoji_filter_function(condition, emoji_list: List[str]) -> List[str]:
    """Filter emojis based on condition! 🔍✨"""
    result = list(filter(condition, emoji_list))
    return result

def emoji_reduce_function(func, emoji_list: List[str], initial=None) -> str:
    """Reduce emoji list to single value! 🔢➡️1️⃣"""
    if initial is not None:
        result = reduce(func, emoji_list, initial)
    else:
        result = reduce(func, emoji_list)
    return result

# Higher-order functions with emojis! 🎯✨
def create_emoji_counter(target_emoji: str):
    """Create a function that counts specific emoji! 🔢🎯"""
    def count_emoji(text: str) -> int:
        return text.count(target_emoji)
    return count_emoji

def emoji_decorator(emoji: str):
    """Decorator that adds emoji to function output! 🎨✨"""
    def decorator(func):
        def wrapper(*args, **kwargs):
            result = func(*args, **kwargs)
            return f"{emoji} {result} {emoji}"
        return wrapper
    return decorator

@emoji_decorator("🌟")
def greet_with_style(name: str) -> str:
    """Greet someone with style! 👋✨"""
    return f"Hello, {name}! Welcome to the emoji world!"

@emoji_decorator("🎯")
def calculate_emoji_score(emojis: List[str]) -> str:
    """Calculate score based on emoji count! 🧮📊"""
    score = len(emojis) * 10
    return f"Your emoji score is: {score} points!"

# Functional composition with emojis! 🧩🔗
def compose(*functions):
    """Compose multiple functions together! 🔗✨"""
    return reduce(lambda f, g: lambda x: f(g(x)), functions, lambda x: x)

def add_sparkles(text: str) -> str:
    """Add sparkles to text! ✨"""
    return f"✨{text}✨"

def add_rainbow(text: str) -> str:
    """Add rainbow to text! 🌈"""
    return f"🌈{text}🌈"

def make_uppercase(text: str) -> str:
    """Make text uppercase! 📢"""
    return text.upper()

# Combine all decorations! 🎨🌈✨
emoji_beautifier = compose(add_sparkles, add_rainbow, make_uppercase)

# ============================================
# 6. ADVANCED EXAMPLES & DEMOS 🚀🎪
# ============================================

def run_all_demos():
    """Run demonstrations of all code examples! 🎪🚀"""
    print("🎪 ADVANCED PYTHON DEMOS STARTING! 🚀\n")
    print("=" * 50)
    
    # 1. Animal Demo 🐾
    print("\n🐾 ANIMAL DEMO:")
    dog = Dog("Buddy", "Golden Retriever", 3)
    cat = Cat("Whiskers", "Orange", 2)
    
    print(dog.make_sound())
    print(dog.learn_trick("sit"))
    print(dog.learn_trick("roll over"))
    print(dog.perform_trick("sit"))
    print()
    print(cat.make_sound())
    print(cat.knock_things_over())
    print(cat.hunt("laser dot"))
    
    # 2. Data Structures Demo 📊
    print("\n📊 DATA STRUCTURES DEMO:")
    
    # Hash Map
    emoji_map = EmojiHashMap(5)
    print(emoji_map.put("happiness", "😊"))
    print(emoji_map.put("sadness", "😢"))
    print(emoji_map.put("excitement", "🤩"))
    print(emoji_map.get("happiness"))
    print(emoji_map.display_structure())
    
    # Stack
    print("\n📚 STACK DEMO:")
    stack = EmojiStack()
    print(stack.push("📖 Book 1"))
    print(stack.push("📗 Book 2"))
    print(stack.push("📘 Book 3"))
    print(stack.visualize())
    print(stack.pop())
    print(stack.peek())
    
    # Binary Search Tree
    print("\n🌳 BINARY TREE DEMO:")
    tree = EmojiBinarySearchTree()
    print(tree.insert(50, "🌳"))
    print(tree.insert(30, "🌿"))
    print(tree.insert(70, "🌲"))
    print(tree.insert(20, "🍃"))
    print(tree.insert(80, "🌴"))
    print(tree.search(30))
    print(tree.search(100))
    print(tree.inorder_traversal())
    
    # 3. Observer Pattern Demo 📰
    print("\n📰 NEWS AGENCY DEMO:")
    agency = EmojiNewsAgency("TechNews 💻")
    
    reader1 = NewsReader("Alice", ["tech", "general"])
    reader2 = NewsReader("Bob", ["sports", "entertainment"])
    reader3 = NewsReader("Carol", ["tech", "breaking"])
    
    print(agency.subscribe(reader1))
    print(agency.subscribe(reader2))
    print(agency.subscribe(reader3))
    
    print("\n📢 Publishing news:")
    print(agency.publish_news("New AI breakthrough announced!", "tech"))
    print(agency.publish_news("Local team wins championship!", "sports"))
    print(agency.publish_news("Breaking: Stock market hits record high!", "breaking"))
    
    print(f"\n{reader1.get_news_summary()}")
    
    # 4. Character Factory Demo 🏭
    print("\n🏭 CHARACTER FACTORY DEMO:")
    factory = EmojiCharacterFactory()
    
    warrior = factory.create_character("warrior", "Conan")
    mage = factory.create_character("mage", "Gandalf")
    healer = factory.create_character("healer", "Florence")
    
    print(f"Created: {warrior.name} {warrior.emoji}")
    print(warrior.special_ability())
    print(f"Stats: {warrior.get_stats()}\n")
    
    print(f"Created: {mage.name} {mage.emoji}")
    print(mage.special_ability())
    print(f"Stats: {mage.get_stats()}\n")
    
    print(f"Created: {healer.name} {healer.emoji}")
    print(healer.special_ability())
    print(f"Stats: {healer.get_stats()}\n")
    
    # Random party
    print("🎲 Creating random party:")
    party = factory.create_party(4)
    for character in party:
        print(f"  {character.name} {character.emoji} - {character.special_ability()}")
    
    # 5. Functional Programming Demo 🧩
    print("\n🧩 FUNCTIONAL PROGRAMMING DEMO:")
    
    emojis = ["😊", "😢", "🤩", "😴", "🥳", "😊", "🤩"]
    
    # Count specific emojis
    count_happy = create_emoji_counter("😊")
    print(f"😊 appears {count_happy(''.join(emojis))} times")
    
    # Use decorators
    print(greet_with_style("Python Coder"))
    print(calculate_emoji_score(emojis))
    
    # Function composition
    result = emoji_beautifier("hello world")
    print(f"Beautified text: {result}")
    
    # Map, filter, reduce examples
    emoji_lengths = emoji_map_function(len, emojis)
    print(f"Emoji lengths: {emoji_lengths}")
    
    unique_emojis = list(set(emojis))
    print(f"Unique emojis: {unique_emojis}")
    
    print("\n🎉 ALL DEMOS COMPLETED! ✨")
    print("=" * 50)

# Async demo runner
async def run_async_demo():
    """Run async programming demo! ⚡🌐"""
    print("\n⚡ ASYNC PROGRAMMING DEMO:")
    await weather_dashboard_demo()

if __name__ == "__main__":
    # Run synchronous demos
    run_all_demos()
    
    # Run async demo
    print("\n" + "=" * 50)
    asyncio.run(run_async_demo())
    
    print("\n🎊 ALL ADVANCED PYTHON EXAMPLES COMPLETED! 🎊")
    print("🚀 Ready for mini model training! 🤖📚✨")