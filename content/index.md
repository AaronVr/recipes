# Aaron's Recipes

Welcome to my GitHub recipe repository! Here you will find all my favourite
personal recipes, most of which were arrived at by obsessively making and
remaking the same dish.

(Admittedly this website was also the result of some frustration with
normal notetaking apps and it's neat to have my recipes version
controlled.)

{% for recipe in collections.recipes %}
- [{{ recipe.data.title }}]({{ recipe.url }})
{% endfor %}
