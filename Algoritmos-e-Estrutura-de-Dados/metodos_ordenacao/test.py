import random
from bubble import bubble_sort
from insertion import insertion_sort
from selection import selection_sort

any_numbers = random.sample(range(1, 1000), 42)

if __name__ == "__main__":
    lista = any_numbers
    print(lista)
    #bubble_sort(lista)
    #selection_sort(lista)
    insertion_sort(lista)
    print("\n Ordenado: ")
    print(lista)