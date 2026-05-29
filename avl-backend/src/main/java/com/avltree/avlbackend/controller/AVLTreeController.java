package com.avltree.avlbackend.controller;

import com.avltree.avlbackend.model.TreeResponse;
import com.avltree.avlbackend.service.AVLTreeService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/tree")
@CrossOrigin(origins = "http://localhost:3000")
public class AVLTreeController {

    private final AVLTreeService treeService;

    public AVLTreeController(AVLTreeService treeService) {
        this.treeService = treeService;
    }

    @PostMapping("/insert")
    public ResponseEntity<TreeResponse> insert(@RequestBody Map<String, Integer> body) {
        Integer value = body.get("value");
        if (value == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(treeService.insert(value));
    }

    @PostMapping("/delete")
    public ResponseEntity<TreeResponse> delete(@RequestBody Map<String, Integer> body) {
        Integer value = body.get("value");
        if (value == null) {
            return ResponseEntity.badRequest().build();
        }
        return ResponseEntity.ok(treeService.delete(value));
    }

    @GetMapping("/traversal")
    public ResponseEntity<TreeResponse> traversal(@RequestParam(defaultValue = "preorder") String type) {
        return ResponseEntity.ok(treeService.traversal(type));
    }

    @GetMapping("/search")
    public ResponseEntity<TreeResponse> search(@RequestParam int value) {
        return ResponseEntity.ok(treeService.search(value));
    }

    @DeleteMapping("/clear")
    public ResponseEntity<TreeResponse> clear() {
        return ResponseEntity.ok(treeService.clear());
    }
}
